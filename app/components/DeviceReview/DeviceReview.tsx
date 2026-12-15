import React from 'react'
import "./devicereview.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { DeviceChildReport, DeviceReport } from '@/app/states/questionnaireState';
import { Accessory, Warranty } from '@/app/states/productState';
import { GraphicCard, Hardisk, ModelYear, Processor, Ram, ScreenSize } from '@/app/states/deviceConfig';

type DeviceReviewProps = {
    parent: DeviceReport[];
    warrantyList: Warranty[] | [];
    attachedAccessoriesList: Accessory[] | [];
    selectedConfig: (
        | Ram
        | GraphicCard
        | Hardisk
        | ScreenSize
        | ModelYear
        | Processor
    )[];
}


export const DeviceReview = ({ parent, warrantyList, attachedAccessoriesList, selectedConfig }: DeviceReviewProps) => {

    const renderConfigDetails = (config: Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor, index: number) => {
        if ('graphic_card' in config) {
            // If the config is of type GraphicCard
            return (
                <div className='defects-row'>
                    <li className='defects' key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.graphic_card}</li>
                </div>
            );
        } else if ('ram' in config) {
            // If the config is of type Ram
            return (
                <div className='defects-row'>
                    <li className='defects' key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.ram}</li>
                </div>
            )

        } else if ('processor' in config) {
            // If the config is of type Processor
            return (
                <div className='defects-row'>
                    <li className='defects' key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.processor}</li>
                </div>
            );
        } else if ('hard_disk' in config) {
            // If the config is of type Hardisk
            return (
                <div className='defects-row'>
                    <li className='defects' key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.hard_disk}</li>
                </div>
            );
        } else if ('screen' in config) {
            // If the config is of type ScreenSize
            return (
                <div className='defects-row'>
                    <li className='defects' key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.screen}</li>
                </div>
            );
        } else if ('model' in config) {
            // If the config is of type ModelYear
            return (
                <div className='defects-row'>
                    <li className='defects' key={index} style={{ listStyleType: "disc", fontSize: "12px", lineHeight: "15px" }}> {config.model}</li>
                </div>
            );
        }
    };

    return (
        <div className='device-review-container'>
            <div className="device-review-header">
                <h2>Review</h2>
                <p>Review your answers before placing order</p>
            </div>
            <div className="device-review-body">
                <h2 className='ass-review'>
                    <FontAwesomeIcon icon={faCircleCheck} className="icon" />
                    Review Your Assessment</h2>
                <div className='device-defects'>

                    <div className="defect-info">
                        <p>
                            <FontAwesomeIcon icon={faCircle} className="icon" />
                            {parent[0]?.question}
                        </p>
                    </div>
                </div>
                {parent.length > 0 &&
                    parent.slice(1).map((item: DeviceReport, index: number) =>
                        item.child?.length > 0 && (
                            <div
                                key={index}
                                className="device-defects"
                            >

                                <div className="defect-info">
                                    <p>
                                        <FontAwesomeIcon icon={faCircle} className="icon" />
                                        {item.question}
                                    </p>

                                    <div className="defects-wrapper">
                                        {item.child.map((child: DeviceChildReport) => (
                                            <div
                                                key={child.id}
                                                className="defects-row"
                                            >
                                                <div className="defects">
                                                    <span>{child.question_of_subquestion}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )
                    )}

                {warrantyList?.length > 0 &&
                    warrantyList.map((item: Warranty, index: number) => (
                        <div
                            key={index}
                            className="device-defects"
                        >
                            {/* <div className="inspection-device-image"></div> */}

                            <div className="defect-info">
                                <p>
                                    <FontAwesomeIcon icon={faCircle} className="icon" />
                                    Warranty
                                </p>

                                <div className="defects-wrapper">

                                    <div
                                        key={item.id}
                                        className="defects-row"
                                    >
                                        <div className="defects">
                                            <span>{item.warranty}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                {attachedAccessoriesList?.length > 0 && (
                    <div className="device-defects">
                        {/* <div className="inspection-device-image"></div> */}

                        <div className="defect-info">
                            <p>
                                <FontAwesomeIcon icon={faCircle} className="icon" />
                                Accessories
                            </p>

                            <div className="defects-wrapper">
                                {attachedAccessoriesList.map((item: Accessory) => (
                                    <div
                                        key={item.id}
                                        className="defects-row"
                                    >
                                        <div className="defects">
                                            <span>{item.parent}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {selectedConfig?.length > 0 && (
                    <div className="device-defects">
                        {/* <div className="inspection-device-image"></div> */}
                        <div className="defect-info">
                            <p>
                                <FontAwesomeIcon icon={faCircle} className="icon" />
                                Selected Configuration
                            </p>

                            <div >
                                <ul className="defects-wrapper" style={{ listStyleType: "disc", paddingLeft: "10px" }}>
                                    {
                                        selectedConfig.map((config: Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor, index: number) => (
                                            renderConfigDetails(config, index)
                                        ))
                                    }
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}