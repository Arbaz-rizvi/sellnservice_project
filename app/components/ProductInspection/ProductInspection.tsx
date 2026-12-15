'use client'

import React, { Fragment, useState } from 'react'
import './productinspection.scss'
import Image from 'next/image';
import { AccessoriesAndWarranty } from '@/app/components/AccessoriesAndWarranty/AccessoriesAndWarranty';
import { ChildQuestion, ParentQuestion, SubChildQuestion } from '@/app/states/deviceReportState';
import { DeviceChildReport, DeviceReport } from '@/app/states/questionnaireState';
// import { getQuestionActions } from '@/app/api/questionnaire/questionnaire';
import { SubQuestions } from '@/app/components/SubQuestions/SubQuestions';
import { FirstQuestion } from '@/app/components/FirstQuestion/FirstQuestion';
import { VariantResponse } from '@/app/states/orderState';
import { Accessory, ProductDetailWarrantyAccessory, Warranty } from '@/app/states/productState';
// import { getProductVariantBySlugAction, getProductWarrantyAccessoriesAction } from '@/app/api/product/products';
import { LaptopConfig } from '@/app/components/LaptopConfig/LaptopConfig';
import { GraphicCard, Hardisk, ModelYear, Processor, Ram, ScreenSize } from '@/app/states/deviceConfig';

// import { useSearchParams } from 'next/navigation'
// import { decryptData } from '@/app/utils/encryption'
// import { useProductInspectionParams } from './hooks/useProductInspectionParams';

interface ProductInspectionProps {
  deviceQuestions: ParentQuestion | null;
  warrantyAccessories: ProductDetailWarrantyAccessory | null;
  product: VariantResponse | null;
}

const ProductInspection = ({ deviceQuestions, warrantyAccessories, product }: ProductInspectionProps) => {
  // const [deviceQuestions, setDeviceQuestions] = useState<ParentQuestion | null>(null);

  const [clickedFirstQuestion, setClickedFirstQuestion] = useState(false)
  // const [warrantyAccessories, setWarrantyAccessories] = useState<ProductDetailWarrantyAccessory | null>(null)
  const [warrantPage, setWarrantyPage] = useState<boolean>(false)
  const [selectedConfig, setSelectedConfig] = useState<(Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor)[]>([])
  // const clickedFirstQuestion = localStorage.getItem("clickedFirstQuestion")
  //   ? JSON.parse(localStorage.getItem("clickedFirstQuestion") as string)
  //   : false;
  const [isLaptopConfigOpen, setIsLaptopnConfigOpen] = useState<boolean>(false)
  const [showSubQuestion, setShowSubQuestion] = useState(clickedFirstQuestion);
  const [isNoDeffectButtonShow, setIsNoDeffectButtonShow] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<SubChildQuestion[] | []>([]);
  const [parent, setParent] = useState<DeviceReport[]>([]);
  const [isNoDeffectClicked, setIsNoDeffectClicked] = useState(false);
  // const [product, setProduct] = useState<VariantResponse | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<ChildQuestion | null>(null);
  // const [order, setOrder] = useState<Order | null>(null);
  const [warrantyList, setWarrantyList] = useState<Warranty[] | []>([]);
  const [attachedAccessoriesList, setAttachedAccessoriesList] = useState<Accessory[] | []>([]);
  // let product_details: VariantResponse | undefined;




  // const fetchQuestion = async (productId: string, productCatId: string, brandId: string) => {
  //   const result = await getQuestionActions(productId, productCatId, brandId)
  //   if (result) {
  //     setDeviceQuestions(result.questionnaire);
  //   }
  // }
  // const fetchWarrantyAccessories = async (prod_category: number, prod_id: number) => {
  //   const result = await getProductWarrantyAccessoriesAction(prod_category, prod_id)
  //   if (result) {
  //     setWarrantyAccessories(result);
  //   }
  // }

  // const fetchProductDetails = async (category: string, variant: string) => {
  //   const result = await getProductVariantBySlugAction(category, variant)
  //   setProduct(result)
  // }
  // const {
  //   productId,
  //   categoryId,
  //   brandId,
  //   categorySlug,
  //   variantSlug,
  //   isValid,
  // } = useProductInspectionParams();

  // useEffect(() => {
  //   if (isValid) {
  //     fetchQuestion(
  //       productId!.toString(),
  //       categoryId!.toString(),
  //       brandId!.toString()
  //     );

  //     fetchWarrantyAccessories(categoryId!, productId!);
  //   }
  //   if (categorySlug && variantSlug) {
  //     fetchProductDetails(categorySlug, variantSlug)
  //   }
  // }, [isValid, productId, categoryId, brandId, categorySlug, variantSlug]);

  // useEffect(() => {
  //   const storedOrder = localStorage.getItem("ord");
  //   if (storedOrder) {
  //     const decryptedOrder = decryptData<Order>(storedOrder);
  //     if (decryptedOrder) setOrder(decryptedOrder);
  //   }
  // }, []);

  // useEffect(() => {
  //   if (order) {
  //     fetchQuestion(order.prod_id, order.prod_category.toString(), order.prod_brand_id.toString());
  //     fetchWarrantyAccessories(Number(order.prod_category), Number(order.prod_id))
  //   }
  // }, [order]);
  // useEffect(() => {
  //   try {
  //     const storedValue = localStorage.getItem("isWarrantyPage");
  //     setWarrantyPage(storedValue ? JSON.parse(storedValue) : false);
  //   } catch (error) {
  //     console.error("Error accessing localStorage:", error);
  //   }
  // }, []);


  const handleButtonClick = (device_question: ParentQuestion, if_yes: boolean) => {
    // localStorage.setItem("clickedFirstQuestion", String(true));
    // if (order && order.prod_category_slug == "sell-laptops") {
    //   setIsLaptopnConfigOpen(true)
    // }
    if (product?.product.category_slug == "sell-laptops") {
      setIsLaptopnConfigOpen(true)
    }
    setClickedFirstQuestion(true)
    // find if question is in the data array
    setParent((prevParent: DeviceReport[]) => {
      let newData: DeviceReport[]
      if (prevParent.length > 0) {
        newData = [
          {
            question: if_yes ? device_question?.if_yes : device_question?.if_no,
            parentId: 0,
            weightage: if_yes ? 0 : device_question?.weightage,
            image: device_question.prop_image || "",
            child: [],
          },
          ...prevParent.slice(1),
        ];
      } else {
        newData = [
          {
            question: if_yes ? device_question?.if_yes : device_question?.if_no,
            parentId: 0,
            weightage: if_yes ? 0 : device_question?.weightage,
            image: device_question.prop_image || "",
            child: [],
          }
        ];
      }
      setShowSubQuestion(true);
      return newData;
    });
  }


  const SubQuestionsFragment = ({
    subQuestions,
    showSubQuestion,
  }: { subQuestions: ChildQuestion[], showSubQuestion: boolean }) => {
    return (
      <Fragment>
        <SubQuestions
          isNoDeffectButtonShow={isNoDeffectButtonShow}
          setIsNoDeffectButtonShow={setIsNoDeffectButtonShow}
          subQuestions={subQuestions}
          setParent={setParent}
          parent={parent}
          setSelectedCategory={setSelectedCategory}
          selectedCategory={selectedCategory}
          setIsNoDeffectClicked={setIsNoDeffectClicked}
          isNoDeffectClicked={isNoDeffectClicked}
          setSelectedQuestion={setSelectedQuestion}
          selectedQuestion={selectedQuestion}
          showSubQuestion={showSubQuestion}
          setWarrantyPage={setWarrantyPage}

        />
      </Fragment>
    );
  };

  const showQuest = (question: ParentQuestion | null) => {
    return (
      <Fragment>
        {!warrantPage && !clickedFirstQuestion && question ?
          (
            <FirstQuestion handleButtonClick={handleButtonClick} deviceQuestions={question} />

          ) :
          null
        }
        {
          !warrantPage && clickedFirstQuestion && question && !isLaptopConfigOpen &&
          <SubQuestionsFragment
            subQuestions={question.specialsubquestion}
            showSubQuestion={showSubQuestion} />
        }
      </Fragment>
    )
  }



 const renderConfigDetails = (config: Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor, index: number) => {
    if ('graphic_card' in config) {
      // If the config is of type GraphicCard
      return (
        <li key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.graphic_card}</li>
      );
    } else if ('ram' in config) {
      // If the config is of type Ram
      return (
        <li key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.ram}</li>
      )

    } else if ('processor' in config) {
      // If the config is of type Processor
      return (
        <li key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.processor}</li>
      );
    } else if ('hard_disk' in config) {
      // If the config is of type Hardisk
      return (
        <li key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.hard_disk}</li>
      );
    } else if ('screen' in config) {
      // If the config is of type ScreenSize
      return (
        <li key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.screen}</li>
      );
    } else if ('model' in config) {
      // If the config is of type ModelYear
      return (
        <li key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.model}</li>
      );
    }
  };
  return (
    <div className='full-page-container'>
      <div className='page-container'>
        <div className='inner-page-container'>
          <div className='body-container'>
            {/* Device Question */}
            {showQuest(deviceQuestions)}
            {
              warrantPage && !isLaptopConfigOpen && (
                <AccessoriesAndWarranty
                  warrantyAccessories={warrantyAccessories}
                  setWarrantyList={setWarrantyList}
                  setAttachedAccessoriesList={setAttachedAccessoriesList}
                  attachedAccessoriesList={attachedAccessoriesList}
                  warrantyList={warrantyList}
                  mrp={Number(product?.variant.price)}
                  parent={parent}
                  orderId={Number(product?.product.id)}
                  orderVarId={Number(product?.variant.id)}
                  selectedConfig={selectedConfig}
                />
              )
            }
            {isLaptopConfigOpen && clickedFirstQuestion && (
              <LaptopConfig
                setIsLaptopnConfigOpen={setIsLaptopnConfigOpen}
                setSelectedConfig={setSelectedConfig}
              />
            )}
          </div>

          {/* DEVICE-EVALUTION */}
          <div className='nav-container'>
            <div className='inner-nav-container'>
              {product && (
                <>
                  <div className='image-container'>
                    <Image
                      src={product.product.image}
                      alt="Phone images"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                    />
                  </div>
                  <div className='product-name-container'>
                    <span>{product.product.name}</span>
                  </div>
                  <div className='varient-container'>
                    <span>{product.variant.name}</span>
                  </div>
                </>
              )}
              {!warrantPage && parent.length > 0 && (
                <div className='Device-Evaluation'>
                  <span>Device Evaluation</span>
                </div>
              )
              }

              {!warrantPage && parent.length > 0 && (
                parent.map((item: DeviceReport, index: number) => (
                  <div key={index}
                    //  className='defects-container'
                    className={index === 0 ? 'iPhone-makes-call' : 'defects-container'}
                  >
                    <div className='defects-header-container'>
                      <span>{item.question}</span>
                    </div>
                    {
                      item.child.length > 0 &&
                      item.child.map((child: DeviceChildReport) => (
                        <div key={child.id} className='defects-body-container' style={{ width: "100%" }}>
                          {/* <span>{child.question_of_subquestion}</span> */}
                          <ul style={{ listStyleType: "disc", paddingLeft: "10px" }}>
                            <li style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}>{child.question_of_subquestion}</li>
                          </ul>

                        </div>
                      )
                      )
                    }
                  </div>
                ))
              )}

              {!warrantPage && selectedConfig.length > 0 && (
                <>
                  <div className='laptop-config-container'>

                    <div className="laptop-config-header-container">
                      <span>
                        Laptop Configuration
                      </span>
                    </div>
                    {
                      // selectedConfig.map((config: Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor) => (
                      // <div key={config.id} className="defects-container">
                      <div className="laptop-defects-container">
                        <div className='defects-body-container'>
                          <ul style={{ listStyleType: "disc", paddingLeft: "10px" }}>
                            {
                              selectedConfig.map((config: Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor, index: number) => (
                                renderConfigDetails(config, index)
                                // <li style={{ listStyleType: "disc", fontSize: "13px", lineHeight: "20px" }} key={config.id}>
                                //   {             
                                //     'ram' in config && config.ram ||
                                //     'graphic_card' in config && config.graphic_card ||
                                //     'hard_disk' in config && config.hard_disk ||
                                //     'screen' in config && config.screen ||
                                //     'model' in config && config.model ||
                                //     'processor' in config && config.processor
                                //   }
                                // </li>
                              ))
                            }

                            {/* {renderConfigDetails(config)}
                             */}


                          </ul>
                        </div>
                      </div>
                      // ))
                    }
                  </div>
                </>
              )}

              {
                warrantPage && (
                  <>
                    <div className='select-belongings-contaianer'>
                      <span>Select Your Blongings</span>
                    </div>
                    <div className="accesories-container">
                      <div className="acceaories-header-container">
                        <span>Accesories</span>
                      </div>
                      <div className="acceaories-body-container">
                        <ul style={{ listStyleType: "disc", paddingLeft: "10px" }}>
                          {attachedAccessoriesList.length > 0 &&
                            attachedAccessoriesList.map((item: Accessory) => (
                              <li style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px", padding: "4px 0px" }} key={item.id}>{item.parent}</li>
                            )
                            )}
                        </ul>
                      </div>
                    </div>
                    <div className="accesories-container">
                      <div className="acceaories-header-container">
                        <span> warranty</span>
                      </div>
                      {warrantyList.length > 0 && (
                        warrantyList.map((warranty: Warranty) => (
                          <div key={warranty.id} className="acceaories-body-container">
                            <span>
                              {warranty.warranty}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </>
                )
              }
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default ProductInspection;
