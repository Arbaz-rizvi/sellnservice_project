import { Button, Dialog, DialogBody, DialogFooter } from '@material-tailwind/react'
import React, { useState } from 'react'
import { useSession } from 'next-auth/react';
import './deleteaccountmodal.scss'
import { signOut } from "next-auth/react";
import { deleteUserAction } from '@/app/api/accounts/user';

interface DeleteAccountProps {
    isOpen: boolean,
    closeModal: () => void
}


export const DeleteAccountModal = ({ isOpen, closeModal }: DeleteAccountProps) => {
    const [resonOfDeletion, setReasonOfDeletion] = useState<string | null>(null);
    const { data: session } = useSession();
    const [, setError] = useState<string | null>(null)
    const [reasonError, setReasonError] = useState<boolean>(false)
    const [isDeleteAccountLoading, setIsdeleteAccountLoading] = useState<boolean>(false)

    const handleDeleteUser = async () => {
        if (!session) {
            return;
        }
        try {
            setIsdeleteAccountLoading(true)
            if (!resonOfDeletion || !resonOfDeletion.trim()) {
                setReasonError(true);
                return;
            } else {
                setReasonError(false);
            }
            const result = await deleteUserAction(
                session.accessToken,
                session.user.phone_number,
                String(resonOfDeletion),
            );
            if (result.detail) {
                signOut();
            }


        } catch (error) {

            setError(`Something Went Wroing: ${error}`);
        } finally {
            setIsdeleteAccountLoading(false);
        }
    };

    return (
        <>
            {isOpen && (

                <Dialog
                    placeholder="true"
                    className="delete-custom-dialog"
                    onPointerEnterCapture={() => { }}
                    onPointerLeaveCapture={() => { }}
                    open={isOpen}
                    handler={closeModal}
                    animate={{
                        mount: { scale: 1, y: 0 },
                        unmount: { scale: 0.9, y: -100 },
                    }}>
                    <DialogBody
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                    >
                        <div className="dialog-body-container">
                            <div className="login-title-container">
                                <span>Delete Account</span>
                                <h2>Are you sure you want to Delete your account ?<br />
                                    This action cannot be undone</h2>
                                <form>
                                    <textarea
                                        name="reason"
                                        id="reason"
                                        className={reasonError ? 'error-textarea' : ''}
                                        onChange={(e) => setReasonOfDeletion(e.target.value)}
                                        placeholder='Reason of Delete' ></textarea><br />
                                    <Button

                                        placeholder="true"
                                        onPointerEnterCapture={() => { }}
                                        onPointerLeaveCapture={() => { }}
                                        onClick={handleDeleteUser}
                                        className="delete-btn"
                                    >
                                        {isDeleteAccountLoading ?
                                            (
                                                <span className="loader"></span>
                                            ) : (
                                                <span>Delete</span>
                                            )}
                                    </Button>
                                </form>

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
                            <span>Close</span>
                        </Button>


                    </DialogFooter>
                </Dialog>

            )}
        </>
    )
}
