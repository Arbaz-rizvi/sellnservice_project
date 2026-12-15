"use client"
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import './laptopconfig.scss'
import Select from 'react-select';
import { getDeviceConfigAction } from '@/app/api/deviceConfig/configurations';
import { Ram, Processor, ModelYear, ScreenSize, GraphicCard, Hardisk } from '@/app/states/deviceConfig';
// import Image from 'next/image';

interface LaptopConfigProps {
    setIsLaptopnConfigOpen: Dispatch<SetStateAction<boolean>>;
    setSelectedConfig: Dispatch<SetStateAction<(Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor)[]>>;
}

interface Errors {
    processor: string | "";
    ram: string | "";
    hardisk: string | "";
    modelYear: string | "";
    graphicCard: string | "";
    screenSize: string | "";
}


interface DeviceConfig {
    processors: Processor[] | [];
    rams: Ram[] | [];
    hard_disks: Hardisk[] | [];
    model_years: ModelYear[] | [];
    screen_sizes: ScreenSize[] | [];
    graphic_cards: GraphicCard[] | [];
}

export const LaptopConfig = ({ setIsLaptopnConfigOpen, setSelectedConfig }: LaptopConfigProps) => {
    const [configData, setConfigData] = useState<DeviceConfig>({
        processors: [],
        rams: [],
        hard_disks: [],
        model_years: [],
        screen_sizes: [],
        graphic_cards: [],
    });
    const [processor, setProcessor] = useState<Processor | null>(null);
    const [ram, setRam] = useState<Ram | null>(null);
    const [hardisk, setHardDrive] = useState<Hardisk | null>(null);
    const [screenSize, setScreenSize] = useState<ScreenSize | null>(null);
    const [modelYear, setModelYear] = useState<ModelYear | null>(null);
    const [graphicCard, setGraphicCard] = useState<GraphicCard | null>(null);
    const [errors, setErrors] = useState({
        processor: "",
        ram: "",
        hardisk: "",
        modelYear: "",
        graphicCard: "",
        screenSize: "",
    });


    const handleLaptopConfig = () => {
        if (validateForm()) {
            setIsLaptopnConfigOpen(false);
            
        }

    }

    const resetError = (field: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: "", // Reset the error for the specified field
        }));
    };

    const deviceConfigList = async () => {
        try {
            const config_response = await getDeviceConfigAction()

            if (config_response) {
                setConfigData({
                    processors: config_response.processors || [],
                    rams: config_response.rams || [],
                    hard_disks: config_response.hard_disks || [],
                    model_years: config_response.model_years || [],
                    screen_sizes: config_response.screen_sizes || [],
                    graphic_cards: config_response.graphic_cards || [],
                });
            }
        } catch (error) {
            console.error("Error fetching device configurations:", error);
        }
    }
    const findSelectedConfig = (
        config: (Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor) | null,
        resultList: (Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor)[]
    ) => {
        let selectedConfig = null;

        if (config) {
            selectedConfig = resultList?.find((item) => item.id === config.id);
        }

        return selectedConfig;
    };

    useEffect(() => {
        const fields = [
            "processor",
            "hardisk",
            "ram",
            "graphicCard",
            "screenSize",
            "modelYear",
        ];
        const processorSelected = findSelectedConfig(processor, configData.processors);
        const hardiskSelected = findSelectedConfig(hardisk, configData.hard_disks);
        const ramSelected = findSelectedConfig(ram, configData.rams);
        const modelYearSelected = findSelectedConfig(modelYear, configData.model_years);
        const graphicCardSelected = findSelectedConfig(
            graphicCard,
            configData.graphic_cards
        );
        const screenSizeSelected = findSelectedConfig(screenSize, configData.screen_sizes);
        const laptop_configuration = [
            processorSelected,
            hardiskSelected,
            ramSelected,
            modelYearSelected,
            graphicCardSelected,
            screenSizeSelected,
        ];

        fields.forEach((field) => {
            if (eval(field)) {
                resetError(field);
            }
        });

        // if selected field will be null, it will be skipped
        // const filtered_configuration = laptop_configuration.filter(
        //     (value) => value !== null
        // );
        const filtered_configuration = laptop_configuration.filter(
            (value): value is Ram | GraphicCard | Hardisk | ScreenSize | ModelYear | Processor => value !== null && value !== undefined
        );

        setSelectedConfig(filtered_configuration);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        processor,
        ram,
        screenSize,
        hardisk,
        graphicCard,
        modelYear,
        configData
    ]);

    const validateForm = () => {
        const fields: Array<keyof Errors> = [
            "processor",
            "ram",
            "hardisk",
            "modelYear",
            "graphicCard",
            "screenSize",
        ];
        let isValid = true;
        const newErrors: Errors = {
            processor: "",
            ram: "",
            hardisk: "",
            modelYear: "",
            graphicCard: "",
            screenSize: "",
        };

        fields.forEach((field, field_index) => {
            if (!eval(field)) {
                newErrors[field] = `Please select ${field === fields[field_index]
                    ? `a ${field}`
                    : `a ${field.toLowerCase()}`
                    }`;
                isValid = false;
            }
        });

        setErrors(newErrors);

        return isValid;
    };

    useEffect(() => {
        deviceConfigList()
    }, [])

    return (
        <div className='laptop-config-container'>
            <div className="inner-laptop-config-container">
                <div className="laptop-details-container">
                    <div className="device-configuration-header">
                        <h2>Select configuration</h2>
                        <p>Select the system configuration of your device</p>
                    </div>

                    <div className="device-configuration-container">
                        <div className="inner-configuration-container">
                            <span>Processor</span>
                            <Select
                                className='select-input-container'
                                styles={{
                                    control: (provided) => ({
                                        ...provided,
                                        border: errors.processor ? "1px solid red" : provided.border,
                                    }),
                                }}
                                options={configData.processors}
                                getOptionLabel={(option: Processor) => option.processor}
                                getOptionValue={(option: Processor) => String(option.id)}
                                onChange={(option: Processor | null) => setProcessor(option)}

                            />
                        </div>
                        <div className="inner-configuration-container">
                            <span>RAM</span>
                            <Select
                                className='select-input-container'
                                styles={{
                                    control: (provided) => ({
                                        ...provided,
                                        border: errors.ram ? "1px solid red" : provided.border,
                                    }),
                                }}
                                options={configData.rams}
                                getOptionLabel={(option: Ram) => option.ram}
                                getOptionValue={(option: Ram) => String(option.id)}
                                onChange={(option: Ram | null) => setRam(option)}
                            />
                        </div>

                        <div className="inner-configuration-container">
                            <span>Graphic Card</span>
                            <Select
                                className='select-input-container'
                                styles={{
                                    control: (provided) => ({
                                        ...provided,
                                        border: errors.graphicCard ? "1px solid red" : provided.border,
                                    }),
                                }}
                                options={configData.graphic_cards}
                                getOptionLabel={(option: GraphicCard) => option.graphic_card}
                                getOptionValue={(option: GraphicCard) => String(option.id)}
                                onChange={(option: GraphicCard | null) => setGraphicCard(option)}
                            />
                        </div>
                        <div className="inner-configuration-container">
                            <span>Screen Size</span>
                            <Select
                                className='select-input-container'
                                styles={{
                                    control: (provided) => ({
                                        ...provided,
                                        border: errors.screenSize ? "1px solid red" : provided.border,
                                    }),
                                }}
                                options={configData.screen_sizes}
                                getOptionLabel={(option: ScreenSize) => option.screen}
                                getOptionValue={(option: ScreenSize) => String(option.id)}
                                onChange={(option: ScreenSize | null) => setScreenSize(option)}
                            />
                        </div>
                        <div className="inner-configuration-container">
                            <span>Hardisk</span>
                            <Select
                                className='select-input-container'
                                styles={{
                                    control: (provided) => ({
                                        ...provided,
                                        border: errors.hardisk ? "1px solid red" : provided.border,
                                    }),
                                }}
                                options={configData.hard_disks}
                                getOptionLabel={(option: Hardisk) => option.hard_disk}
                                getOptionValue={(option: Hardisk) => String(option.id)}
                                onChange={(option: Hardisk | null) => setHardDrive(option)}
                            />
                        </div>

                        <div className="inner-configuration-container">
                            <span>Model Year</span>
                            <Select
                                className='select-input-container'
                                styles={{
                                    control: (provided) => ({
                                        ...provided,
                                        border: errors.modelYear ? "1px solid red" : provided.border,
                                    }),
                                }}
                                options={configData.model_years}
                                getOptionLabel={(option: ModelYear) => String(option.model)}
                                getOptionValue={(option: ModelYear) => String(option.id)}
                                onChange={(option: ModelYear | null) => setModelYear(option)}
                            />
                        </div>

                    </div>
                    <div className="footer-button-container">
                        <button onClick={handleLaptopConfig}>Submit</button>
                    </div>
                </div>

                {/* Navigation Bar */}
                {/* <div className="laptop-nav-container">
                    <div className="image-container">
                        <Image
                            src="/images/macbook-air-2024-removebg-preview.webp"
                            alt="laptop"
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                            className="service-image"
                        />
                    </div>
                    <div className="full-vaient-container">
                        <div className="name-container">
                            <span>
                                MacBook Air 2024</span>
                        </div>

                        <div className="varient-container">
                            <div className="selected-varient">
                                <span>Selected varient:  </span> &nbsp;<h4> 8GB/256</h4>
                            </div>

                        </div>
                        <div className="Price-Before-Evaluation">
                            <span>Price Before Evaluation</span>
                            <h2>Total: 60500</h2>
                        </div>
                    </div>

                </div> */}
            </div>
        </div>
    )
}