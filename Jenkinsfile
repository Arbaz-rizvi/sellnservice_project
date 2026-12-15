pipeline {
    agent any

    environment {
        AWS_REGION     = "ap-south-1"
        AWS_ACCOUNT_ID = "484406062996"
        ECR_REPOSITORY = "sellnservice/frontend"

        IMAGE_TAG      = "${env.BUILD_NUMBER}-${env.GIT_COMMIT.take(7)}"
        ECR_REGISTRY   = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
        IMAGE_URI      = "${ECR_REGISTRY}/${ECR_REPOSITORY}:${IMAGE_TAG}"

        EKS_CLUSTER    = "sellnservice-cluster"
        K8S_NAMESPACE  = "prod"
        KUBECONFIG     = "${WORKSPACE}/kubeconfig"
        DEPLOY_TIME    = "${new Date().format("yyyy-MM-dd'T'HH:mm:ss'Z'", TimeZone.getTimeZone('UTC'))}"
    }

    options {
        timestamps()
        timeout(time: 120, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))

        // prevents two frontend deploys running at the same time,
        // which can cause race conditions on kubectl apply
        disableConcurrentBuilds()
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm

                script {
                    env.COMMIT_MESSAGE = sh(
                        script: "git log -1 --pretty=%s",
                        returnStdout: true
                    ).trim()
                }
            }
        }

        // stage('Build & Push Image') {
        //     steps {
        //         sh """
        //         set -e

        //         echo "🔐 AWS Auth..."
        //         aws sts get-caller-identity

        //         aws ecr get-login-password --region ${AWS_REGION} \
        //         | docker login --username AWS --password-stdin ${ECR_REGISTRY}

        //         echo "🏗️ Building image..."

        //         docker build \
        //         --build-arg NEXT_PUBLIC_API_URL=https://admin.sellnservice.com/api/v1 \
        //         -t ${ECR_REPOSITORY}:${IMAGE_TAG} .

        //         docker tag ${ECR_REPOSITORY}:${IMAGE_TAG} ${IMAGE_URI}

        //         echo "🚀 Pushing image..."
        //         docker push ${IMAGE_URI}

        //         echo "✅ Image pushed: ${IMAGE_URI}"
        //         """
        //     }
        // }

        stage('Build & Push Image') {
            steps {
                sh """
                set -e

                echo "🔐 AWS Auth..."
                aws sts get-caller-identity

                aws ecr get-login-password --region ${AWS_REGION} \
                | docker login --username AWS --password-stdin ${ECR_REGISTRY}

                echo "🏗️ Initializing Buildx..."

                docker buildx inspect arm64-builder >/dev/null 2>&1 || \
                docker buildx create --name arm64-builder --driver docker-container

                docker buildx use arm64-builder
                docker buildx inspect --bootstrap

                echo "🧹 Cleaning old build cache..."
                docker builder prune -af || true

                echo "🚀 Building ARM64 image only..."

                export BUILDKIT_MAX_PARALLELISM=1

                docker buildx build \
                    --platform linux/amd64,linux/arm64 \
                    --provenance=false \
                    --build-arg NEXT_PUBLIC_API_URL=https://admin.sellnservice.com/api/v1 \
                    -t ${IMAGE_URI} \
                    --push .

                echo "✅ ARM64 image pushed: ${IMAGE_URI}"
                """
            }
        }

        stage('Connect to EKS') {
            steps {
                sh """
                set -e

                aws eks update-kubeconfig \
                  --region ${AWS_REGION} \
                  --name ${EKS_CLUSTER} \
                  --kubeconfig ${KUBECONFIG}

                # verify cluster is reachable before proceeding
                kubectl cluster-info --kubeconfig ${KUBECONFIG}
                """
            }
        }

        stage('Apply Frontend Resources') {
            steps {
                sh """
                set -e
                export KUBECONFIG=${KUBECONFIG}

                echo "🚀 Applying frontend resources..."

                kubectl apply -n ${K8S_NAMESPACE} -f k8s/frontend-secret.yaml
                kubectl apply -n ${K8S_NAMESPACE} -f k8s/frontend-configmap.yaml
                kubectl apply -n ${K8S_NAMESPACE} -f k8s/frontend-pdb.yaml

                # Inject both IMAGE_URI and DEPLOY_TIME into the manifest.
                # DEPLOY_TIME forces a new pod even if the image tag somehow already exists on the node.

                env IMAGE_URI=${IMAGE_URI} DEPLOY_TIME=${DEPLOY_TIME} \
                envsubst < k8s/frontend.yaml | kubectl apply -n ${K8S_NAMESPACE} -f -

                kubectl annotate deployment sellnservice-frontend \
                  kubernetes.io/change-cause="${IMAGE_TAG} - ${COMMIT_MESSAGE}" \
                  -n ${K8S_NAMESPACE} --overwrite

                echo "⏳ Waiting for rollout..."

                kubectl rollout status deployment/sellnservice-frontend \
                -n ${K8S_NAMESPACE} \
                --timeout=600s

                echo "✅ Frontend deployed successfully"
                """
            }
        }


        stage('Verify Deployment') {
            steps {
                sh """
                set -e
                export KUBECONFIG=${KUBECONFIG}

                echo "📦 Pods:"
                kubectl get pods -n ${K8S_NAMESPACE} -o wide

                # surface any pods stuck in CrashLoopBackOff or Error
                echo "🔍 Checking pod health..."
                UNHEALTHY=\$(kubectl get pods -n ${K8S_NAMESPACE} \
                  --field-selector=status.phase!=Running,status.phase!=Succeeded \
                  --no-headers 2>/dev/null | wc -l)
                  
                if [ "\$UNHEALTHY" -gt "0" ]; then
                  echo "⚠️  Warning: \$UNHEALTHY pod(s) not healthy — check above output"
                fi

                echo "📊 Resource usage:"
                kubectl top pods -n ${K8S_NAMESPACE} || true
                """
            }
        }
    }

    post {
        success {
            echo "✅ Frontend Deployment Successful: ${IMAGE_TAG}"
            // ADDED: tag as 'stable' after a confirmed successful deploy.
            // This image is what --cache-from pulls on the next build.
            // sh """
            // docker tag ${IMAGE_URI} ${ECR_REGISTRY}/${ECR_REPOSITORY}:stable
            // docker push ${ECR_REGISTRY}/${ECR_REPOSITORY}:stable

            // """
        }

        failure {
            echo "❌ Deployment Failed! Rolling back..."

            sh """
            export KUBECONFIG=${KUBECONFIG}

            kubectl rollout undo deployment/sellnservice-frontend \
              -n ${K8S_NAMESPACE} || true

            # wait for the rollback to actually complete, not just be initiated
            echo "⏳ Waiting for rollback..."
            kubectl rollout status deployment/sellnservice-frontend \
              -n ${K8S_NAMESPACE} --timeout=600s || true
            """
        }

        always {
            echo "🧹 Cleaning up..."

            // Clean up old local Docker images
            sh """
            docker buildx prune -af --filter 'until=24h' || true
            docker image prune -af --filter 'until=24h' || true
            docker container prune -f || true
            """

            sh "rm -f ${KUBECONFIG}"
        }
    }
}