"use client"
import React, { useEffect, useState } from 'react'
import './newproductinspection.scss'

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBox, faComment, faMobile } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Question } from '../Question/Question';
import { NewSubQuestion } from '../NewSubQuestion/NewSubQuestion';
// import { NewQuestionOfSubQuestion } from '../NewQuestionOfSubQuestion/NewQuestionOfSubQuestion';
import { DeviceReview } from '../DeviceReview/DeviceReview';
import { NewAccessoriesAndWarranty } from '../NewAccessoriesAndWarranty/NewAccessoriesAndWarranty';
import { ChildQuestion, ParentQuestion, SubChildQuestion } from '@/app/states/deviceReportState';
import { ProductDetailWarrantyAccessory, VariantResponse } from '@/app/states/productState';
// import { GraphicCard, Hardisk, ModelYear, Processor, Ram, ScreenSize } from '@/app/states/deviceConfig';
import { useSession } from 'next-auth/react';
// import { PickupOrderState } from '@/app/states/orderState';
// import { createOrderAction } from '@/app/api/order/orders';
import { LoginModal2 } from '../Modal/LoginModal2';
import { LaptopConfig } from '../LaptopConfig/LaptopConfig';
import { useProductInspection } from './useProductInspection';
import Link from 'next/link';


interface ProductInspectionProps {
    deviceQuestions: ParentQuestion | null;
    warrantyAccessories: ProductDetailWarrantyAccessory | null;
    product: VariantResponse | null;
}

export const NewProductInspection = ({ deviceQuestions, warrantyAccessories, product }: ProductInspectionProps) => {

    const { data: session } = useSession();
    const router = useRouter();

    const {
        step,
        setStep,
        parent,
        setParent,
        handleButtonClick,
        warrantyList,
        setWarrantyList,
        attachedAccessoriesList,
        setAttachedAccessoriesList,
        selectedConfig,
        setSelectedConfig,
        isLoginModalOpen,
        closeLoginModal,
        checkPriceHandler,
        isLaptopConfigOpen,
        setIsLaptopnConfigOpen,
        setIsSameIMEI,
        isSameIMEI,
        loading,
        setSelectedCity
    } = useProductInspection(product!, session!, router);
    const [selectedCategory, setSelectedCategory] = useState<SubChildQuestion[] | []>([]);
    const [selectedQuestion, setSelectedQuestion] = useState<ChildQuestion | null>(null);
    const [isNoDeffectButtonShow, setIsNoDeffectButtonShow] = useState(true);

    const [firstAnswer, setFirstAnswer] = useState<string | null>(null);
    const [secondAnswer, setSecondAnswer] = useState<string | null>(null);

    useEffect(() => {
        const storedCity = localStorage.getItem("city");

        if (storedCity) {
            const city: string = JSON.parse(storedCity);
            setSelectedCity(city);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);


    useEffect(() => {
        if (firstAnswer !== null && secondAnswer !== null) {
            setStep(1);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [firstAnswer, secondAnswer]);


    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [step]);

    const steps = [
        { label: "Basic Check", value: 1 },
        { label: "Questionnaire", value: 2 },
        { label: "Accessories", value: 3 },
        { label: "Review", value: 4 }
    ];
    const totalSteps = 4;
    const currentStep = step + 1;

    const progressPercentage = (currentStep  / totalSteps) * 100;


    return (
        <div className='new-product-inspection-container'>
            <LoginModal2 isOpen={isLoginModalOpen} closeModal={closeLoginModal} />
            <div className="inner-product-inspection-container">
                <div className="product-inspection-body">
                    {/* <div className="product-inspection-step-ribbon">
                        {steps.map((item) => (
                            <button
                                key={item.label}
                                className={`step-ribbon-item ${step >= item.value ? "active" : ""}`}
                            >
                                {step >= item.value && (
                                    <FontAwesomeIcon icon={faCircleCheck} className="icon" />
                                )}
                                {item.label}
                            </button>
                        ))}

                    </div> */}
                    <div className="inspection-progress-card">
                        <div className="progress-header">
                            <h3>
                                Step {currentStep} of {totalSteps}
                            </h3>
                            <span>
                                {Math.round((currentStep / totalSteps) * 100)}% Complete
                            </span>
                        </div>
                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{ width: `${progressPercentage}%` }}
                            />
                        </div>
                        <div className="step-labels">
                            {steps.map((item) => (
                                <div
                                    key={item.value}
                                    className={`step-item ${currentStep >= item.value ? "active" : ""
                                        }`}
                                >
                                    {item.label}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="body-container">
                        {/* {step === 0 && <SellSelectCities cities={cities} onNext={() => setStep(1)} setSelectedCity={setSelectedCity} setEnhancedPrice={setEnhancedPrice} />} */}
                        {step === 0 &&
                            (<Question
                                deviceQuestions={deviceQuestions}
                                setFirstAnswer={setFirstAnswer}
                                setSecondAnswer={setSecondAnswer}
                                firstAnswer={firstAnswer}
                                secondAnswer={secondAnswer}
                                handleButtonClick={handleButtonClick}
                                setIsSameIMEI={setIsSameIMEI}
                            />)}
                        {isLaptopConfigOpen && step === 1 && (
                            <LaptopConfig
                                setIsLaptopnConfigOpen={setIsLaptopnConfigOpen}
                                setSelectedConfig={setSelectedConfig}

                            />
                        )}
                        {step === 1 && !isLaptopConfigOpen &&
                            (<NewSubQuestion
                                subQuestions={deviceQuestions?.specialsubquestion}
                                onNext={() => setStep(2)}
                                setParent={setParent}
                                parent={parent}
                                isNoDeffectButtonShow={isNoDeffectButtonShow}
                                setIsNoDeffectButtonShow={setIsNoDeffectButtonShow}
                                setSelectedCategory={setSelectedCategory}
                                selectedCategory={selectedCategory}
                                setSelectedQuestion={setSelectedQuestion}
                                selectedQuestion={selectedQuestion}
                            />)}
                        {step === 2 &&
                            (<NewAccessoriesAndWarranty
                                warrantyAccessories={warrantyAccessories}
                                setWarrantyList={setWarrantyList}
                                warrantyList={warrantyList}
                                setAttachedAccessoriesList={setAttachedAccessoriesList}
                                attachedAccessoriesList={attachedAccessoriesList}
                                onNext={() => setStep(3)}
                                mrp={Number(product?.variant.price)}
                                parent={parent}
                                orderId={Number(product?.product.id)}
                                orderVarId={Number(product?.variant.id)}
                                selectedConfig={selectedConfig}
                                isSameIMEI={isSameIMEI}
                            />)}
                        {step === 3 &&
                            (<DeviceReview
                                parent={parent}
                                warrantyList={warrantyList}
                                attachedAccessoriesList={attachedAccessoriesList}
                                selectedConfig={selectedConfig}
                            />)}
                    </div>
                </div>

                {/* navigation */}
                <div className="product-inspection-nav">
                    {product && (
                        <div className="Gadgets-details">
                            <div className="gadget-image">
                                <div className="image-box">
                                    <Image
                                        src={product.product.image}
                                        alt="phone image"
                                        fill
                                        style={{ objectFit: "contain" }}
                                    />
                                </div>
                            </div>
                            <div className="gadget-info">
                                <h2>{product.product.name}</h2>
                                <h3>{product.variant.name}</h3>
                                <p><FontAwesomeIcon icon={faMobile} className="icon" /> Best Value for Your Device</p>
                                <p><FontAwesomeIcon icon={faBox} className="icon" /> Quick, Safe & Reliable Servic</p>
                            </div>
                        </div>
                    )}

                    <div className="Need-help ">
                        <div className="icon-container">
                            <FontAwesomeIcon icon={faComment} className="icon" />
                        </div>
                        <div className="help">
                            <h4>Support</h4>
                            <p>Unsure of your device’s condition? </p>
                            <p>Chat with our dedicated team for 24x7 assistance. </p>
                            <Link href="/contact-us">
                             <button>Start Chat</button>
                            </Link>
                           
                        </div>

                    </div>
                </div>
            </div>
            {step === 3 && (
                <div className={`next-button-container ${step === 3 ? "show-mobile" : ""}`}>
                    <div className="inner-next-button-container">
                        <div className="almost-there-button-container">
                            <p>You&apos;re All Set</p>
                            <span>Continue to Final Step</span>
                        </div>
                        <div className="last-review-button-container">
                            <button
                                disabled={step !== 3}
                                onClick={() => {
                                    if (step === 3) {
                                        checkPriceHandler();
                                    }
                                }}
                            >
                                {loading ? (
                                    <span className="loader"></span>
                                ) : (
                                    <span>Submit</span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}