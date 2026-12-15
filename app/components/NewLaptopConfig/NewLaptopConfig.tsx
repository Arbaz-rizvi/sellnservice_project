"use client"
import React, { useState } from 'react'
import "./newlaptopconfig.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLaptop } from "@fortawesome/free-solid-svg-icons";

export const NewLaptopConfig = () => {

    const [] = useState("");

    // Your options (you can fetch this from API later)
    const configurations = [
        { id: 1, label: "8GB RAM / 256GB SSD", value: "8-256" },
        { id: 2, label: "16GB RAM / 512GB SSD", value: "16-512" },
        { id: 3, label: "32GB RAM / 1TB SSD", value: "32-1tb" }
    ];

    return (
        <>
            <div className="new-laptop-Configuration-header">
                <h2>Laptop Configuration</h2>
                <p>Configure Your Device</p>
            </div>

            <div className="new-laptop-Configuration-body">
                <h3>
                    <FontAwesomeIcon icon={faLaptop} className="icon" />
                    Select the system configuration of your device
                </h3>

                <div className="select-configration-container">
                    <div className="custom-select-container">
                        <p>Processor</p>
                        <div className="custom-select">
                            <select >
                                <option style={{backgroundColor:"red"}} value="">Select...</option>
                                {configurations.map((config) => (
                                    <option key={config.id} value={config.value}>
                                        {config.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>


                    <div className="custom-select-container">
                        <p>RAM</p>
                        <div className="custom-select">
                            <select >
                                <option  value="" className='option-container'>Select...</option>
                                {configurations.map((config) => (
                                    <option className='option-container' key={config.id} value={config.value}>
                                        {config.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="custom-select-container">
                        <p>Graphic Card</p>
                        <div className="custom-select">
                            <select >
                                <option value="">Select...</option>
                                {configurations.map((config) => (
                                    <option key={config.id} value={config.value}>
                                        {config.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                     <div className="custom-select-container">
                        <p>Screen Size</p>
                        <div className="custom-select">
                            <select >
                                <option value="">Select...</option>
                                {configurations.map((config) => (
                                    <option key={config.id} value={config.value}>
                                        {config.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>


                     <div className="custom-select-container">
                        <p>Hardisk</p>
                        <div className="custom-select">
                            <select >
                                <option value="">Select...</option>
                                {configurations.map((config) => (
                                    <option key={config.id} value={config.value}>
                                        {config.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                     <div className="custom-select-container">
                        <p>Model Year</p>
                        <div className="custom-select">
                            <select >
                                <option value="">Select...</option>
                                {configurations.map((config) => (
                                    <option key={config.id} value={config.value}>
                                        {config.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                </div>


            </div>
        </>
    )
}