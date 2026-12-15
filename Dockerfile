# =========================
# Base Image
# =========================
FROM --platform=$BUILDPLATFORM node:18-alpine AS base

WORKDIR /app

# Disable telemetry
ENV NEXT_TELEMETRY_DISABLED=1

# =========================
# Dependencies Stage
# =========================
FROM base AS deps

COPY package.json package-lock.json ./

RUN npm ci --omit=dev --prefer-offline --no-audit

# =========================
# Builder Stage
# =========================
FROM base AS builder

WORKDIR /app

# Reduce memory usage during build
ENV NODE_OPTIONS="--max-old-space-size=1024"

COPY package.json package-lock.json ./

RUN npm ci --prefer-offline --no-audit

COPY . .

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

RUN npm run build

# =========================
# Production Runner
# =========================
FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

# Create non-root user
RUN addgroup -S nextjs && adduser -S nextjs -G nextjs

# Copy standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Set ownership
RUN chown -R nextjs:nextjs /app

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]