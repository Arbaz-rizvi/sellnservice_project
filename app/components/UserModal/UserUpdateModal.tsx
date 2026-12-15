import { Button, Dialog, DialogBody, DialogFooter } from '@material-tailwind/react'
import React, { useState } from 'react'
// import { Session } from "next-auth";
import { useSession } from 'next-auth/react';
import './userupdatemodal.scss';
// import { getSession } from "next-auth/react";
import { updateUserInfoAction } from '@/app/api/accounts/user';


interface UserUpdateDetailsProps {
    isOpen: boolean,
    // session: Session | null;
    closeModal: () => void
}


export const UserUpdateDetailsModal = ({ isOpen, closeModal }: UserUpdateDetailsProps) => {

    const { data: session, update } = useSession();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        profile: null as File | null,
    });
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setFormData((prev) => ({
            ...prev,
            profile: file,
        }));
    };

    const handleSubmit = async () => {

        if (!session) {
            return;
        }
        try {
            const res = await updateUserInfoAction(session?.user.phone_number, session?.accessToken, formData.name, formData.email)
            if (res.user_info) {
                // await update({
                //     ...session,
                //     user: { ...session?.user, name: formData.name, email: formData.email },
                // });
                await update({ trigger: "update" });
                closeModal();
            }
        }
        catch (e) {
            console.log(e)
        }
    };

    return (
        <>
            {isOpen && (

                <Dialog
                    placeholder="true"
                    className="user-update-custom-dialog"
                    onPointerEnterCapture={() => { }}
                    onPointerLeaveCapture={() => { }}
                    open={isOpen}
                    handler={closeModal}
                    animate={{
                        mount: { scale: 1, y: 0 },
                        unmount: { scale: 0.9, y: -100 },
                    }}

                >
                    <DialogBody
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                    >
                        <div className="title-container"> <span>Update Profile</span></div>
                        <div className="update-body-container">
                            <div className="name-container">
                                <span>Name</span>
                                <input
                                    type="text"
                                    name='name'
                                    placeholder='Enter Your Name'
                                    value={formData.name}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="name-container">
                                <span>Email</span>
                                <input
                                    type="email"
                                    name='email'
                                    placeholder='Enter Your Email'
                                    value={formData.email}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <div className="name-container">
                                <span>Profile</span>
                                <input
                                    type="file"
                                    name='profile'
                                    onChange={handleFileChange}
                                />
                            </div>
                            <div className="name-container">
                                <button onClick={handleSubmit} >Submit</button>
                            </div>
                            <div>

                            </div>

                        </div>
                    </DialogBody>
                    <DialogFooter
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                        className="footer-containe"

                    >
                        <Button

                            placeholder="true"
                            onPointerEnterCapture={() => { }}
                            onPointerLeaveCapture={() => { }}
                            onClick={closeModal}
                            className="close-btn"
                        >
                            <span >Close</span>
                        </Button>
                    </DialogFooter>
                </Dialog>

            )}
        </>
    )
}
