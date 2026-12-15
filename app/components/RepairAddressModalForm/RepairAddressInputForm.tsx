import React, { Dispatch, SetStateAction, useEffect } from 'react'
import { useForm, Controller } from "react-hook-form";
import Select, { SingleValue } from 'react-select';
import './repairaddressinput.scss'
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup";
import { City, StateWithCity } from '@/app/states/fixtureState';
import { getRepairStateCityAction } from '@/app/api/fixtures/fixtures';
import { addNewUserAddressAction } from '@/app/api/accounts/user_address';
import { useSession } from 'next-auth/react';

interface StateOption {
    id: number;
    name: string;
}

interface CityOption {
    id: number;
    name: string;
}

const schema = yup.object().shape({
    address: yup.string().required("Address is required"),
    street: yup.string().required('Street is required'),
    landmark: yup.string().required('Landmark is required'),
    state: yup.object().shape({
        id: yup.number().required(),
        name: yup.string().required(),
    }).required("State is required"),
    city: yup.object().shape({
        id: yup.number().required(),
        name: yup.string().required(),
    }).nullable().required("City is required"),
});

interface AddressFormData {
    address: string;
    street: string;
    landmark: string;
    state: StateOption;
    city: CityOption;
}

interface AddressFormProps {
    closeModal: () => void,
    fetchUserAddress: () => void,
    stateCityList: StateWithCity[]
    cityOptions: City[]
    setStateCityList: Dispatch<SetStateAction<StateWithCity[]>>;
    setCityOptions: Dispatch<SetStateAction<City[]>>;
    setIsAddressLoading: Dispatch<SetStateAction<boolean>>;
    setErrorMessage: Dispatch<SetStateAction<string | null>>;
}

export const RepairAddressInputForm = ({
    closeModal,
    fetchUserAddress,
    stateCityList,
    cityOptions,
    setStateCityList,
    setCityOptions,
    setIsAddressLoading,
    setErrorMessage
}: AddressFormProps) => {
    const { data: session } = useSession();


    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const fetchCityState = async () => {

        try {
            const response = await getRepairStateCityAction()
            if (response.results) {
                setStateCityList(response.results)
            }
        }
        catch (error) {
            console.error(error);
        }

    }
    const handleStateChange = (selectedOption: SingleValue<StateWithCity>) => {
        if (!selectedOption) {
            // setSelectedState(null);
            // setSelectedCity(null);
            setCityOptions([]);
            return;
        }

        const state = stateCityList.find((state) => state.id === selectedOption.id) || null;
        // setSelectedState(state);
        // setSelectedCity(null); 
        setCityOptions(state ? state.cities : []);
    };

    useEffect(() => {
        fetchCityState();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onSubmit = async (data: AddressFormData) => {
        setIsAddressLoading(true);
        if (!session) {
            return;
        }
        try {
            const result = await addNewUserAddressAction(
                session?.user.id,
                session.accessToken,
                data.address,
                data.street,
                data.landmark,
                data.state.name,
                data.city.name
            );
            if (result.user_info) {
                fetchUserAddress();
                closeModal();
            }
        } catch (error) {
            console.error("Error create User: ", error);
            setErrorMessage("Something Went Wroing");
        } finally {
            setIsAddressLoading(false);
        }
    }


    return (
        <div className='addres-input-container'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="add-address-container">
                    <span>Address</span>
                    <Controller
                        control={control}
                        name="address"
                        render={({ field }) => (
                            <input
                                type="text"
                                id="address"
                                placeholder='Enter Address'
                                {...field}
                                maxLength={50}
                                className={` ${errors.address ? "input-error" : ""}`}
                            />
                        )}
                    />
                </div>
                <div className="Street-contianer">
                    <div className="street">
                        <span>Street</span>
                        <Controller
                            control={control}
                            name="street"
                            render={({ field }) => (
                                <input
                                    type="text"
                                    id="street"
                                    placeholder='Enter Street'
                                    {...field}
                                    maxLength={50}
                                    className={` ${errors.street ? "input-error" : ""}`}
                                />
                            )}
                        />

                    </div>

                    <div className="nearest-landmark">
                        <span>Nearest Landmark</span>
                        <Controller
                            control={control}
                            name="landmark"
                            render={({ field }) => (
                                <input
                                    type="text"
                                    id="landmark"
                                    placeholder='Any Nearest Landmark'
                                    {...field}
                                    maxLength={50}
                                    className={`${errors.landmark ? "input-error" : ""}`}
                                />
                            )}
                        />

                    </div>

                </div>
                <div className="state-container">
                    <div className="state">
                        <span>State</span>
                        <Controller
                            name="state"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={`${errors.state ? "input-error" : ""}`}
                                    isClearable={false}
                                    options={stateCityList}
                                    getOptionLabel={(option) => option.name}
                                    getOptionValue={(option) => String(option.id)}
                                    value={stateCityList.find((option) => option.id === field.value?.id) || null}
                                    onChange={(selectedOption) => {
                                        field.onChange(selectedOption);
                                        handleStateChange(selectedOption);
                                    }}
                                />
                            )}
                        />
                        {/* <Select
                            className='select-input-container'
                            isClearable={false}
                            options={stateCityList}
                            onChange={handleStateChange}
                            getOptionLabel={(option: StateWithCity) => option.name}
                            getOptionValue={(option: StateWithCity) => String(option.id)}
                        /> */}
                    </div>

                    <div className="city">
                        <span>City</span>
                        <Controller
                            name="city"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    className={`${errors.city ? "input-error" : ""}`}
                                    isClearable={false}
                                    options={cityOptions}
                                    getOptionLabel={(option) => option.name}
                                    getOptionValue={(option) => String(option.id)}
                                    value={cityOptions.find((option) => option.id === field.value?.id) || null}
                                    onChange={(selectedOption) => {
                                        field.onChange(selectedOption);
                                        // setSelectedCity(selectedOption)
                                    }}
                                />
                            )}
                        />
                        {/* <Select
                            className='select-input-container'
                            isClearable={false}
                            options={cityOptions}
                            onChange={(option: City | null) => setSelectedCity(option)}
                            getOptionLabel={(option: City) => option.name}
                            getOptionValue={(option: City) => String(option.id)}
                        /> */}
                    </div>


                </div>
                <div className="submit-button-container">
                    <button>Submit</button>
                </div>
            </form>

        </div>


        // <div className='login-pin-container'>
        //     <div className='inner-login-pin-container'>
        //         <div className='login-header'>
        //             {/* <div className='signin-container'>Sign in</div>
        //   <div className='signup-container'>Sign up</div> */}
        //         </div>
        //         <div className='login-body-container'>
        //             <form>
        //                 <div className='input-container'>
        //                     <div className='input-button-container'>

        // <Controller
        //     control={control}
        //     name="phone_number"
        //     render={({ field }) => (
        //         <input
        //             type="text"
        //             id="phone_number"
        //             placeholder='Enter your Phone Number'
        //             {...field}
        //             maxLength={50}
        //         //   className={`input-button ${errors.phone_number ? "input-error" : ""}`}
        //         />
        //     )}
        // />


        //                     </div>
        //                     <div className='input-button-container'>

        //                         <Controller
        //                             control={control}
        //                             name="phone_number"
        //                             render={({ field }) => (
        //                                 <input
        //                                     type="text"
        //                                     id="phone_number"
        //                                     placeholder='Enter your Phone Number'
        //                                     {...field}
        //                                     maxLength={50}
        //                                 //   className={`input-button ${errors.phone_number ? "input-error" : ""}`}
        //                                 />
        //                             )}
        //                         />


        //                     </div>
        //                     <div className='input-button-container'>
        //                         <div className='icon-container'></div>
        //                         <Controller
        //                             control={control}
        //                             name="password"
        //                             render={({ field }) => (
        //                                 <input
        //                                     type="password"
        //                                     id="password"
        //                                     placeholder='Enter your Password'
        //                                     {...field}
        //                                     maxLength={50}
        //                                 //   className={`input-button ${errors.password ? "input-error" : ""}`}
        //                                 />
        //                             )}
        //                         />
        //                     </div>
        //                     <div className="time-container">
        //                         <span>Select State</span>
        //                         <Select
        //                             className='select-input-container'
        //                             options={SelectPayment}
        //                             placeholder='Select Payment Method'
        //                         />
        //                     </div>
        //                     <div className="time-container">
        //                         <span>Select City</span>
        //                         <Select
        //                             className='select-input-container'
        //                             options={SelectPayment}
        //                             placeholder='Select Payment Method'
        //                         />
        //                     </div>
        //                     <div className='update-button-container'>
        //                         <div className='update-button'>
        //                             <button
        //                                 type='submit'
        //                                 style={{ backgroundColor: "black" }}
        //                             // disabled={loginPinLoading}
        //                             >
        //                                 {/* {loginPinLoading ? <span className="loader"></span> : "Login"} */}
        //                             </button>
        //                         </div>
        //                     </div>

        //                 </div>

        //             </form>
        //         </div>
        //     </div>
        // </div>
    )
}
