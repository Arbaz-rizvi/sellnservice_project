import { Button, Dialog, DialogBody, DialogFooter } from '@material-tailwind/react'
import React from 'react'
import './changepasswordmodal.scss'


interface PasswordProps {
    isOpen: boolean,
    closeModal: () => void
}

export const ChangePasswordModal = ({ isOpen, closeModal }: PasswordProps) => {
    return (
        <>
            {isOpen && (

                <Dialog
                    placeholder="true"
                    className="change-password-custom-dialog"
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

                        <div className="Update-Password-header-container">
                            <span>Update Password</span>
                        </div>
                        <div className="dialog-body-container">
                            <p>Enter New Password</p>
                            <input type="text" placeholder='Enter New Password' />
                        </div>
                        <div className="dialog-body-container">
                            <p>Conform Password</p>
                            <input type="text" placeholder='Enter Conform Password' />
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
                            className="sub-btn"
                        >
                            <span >Submit</span>
                        </Button>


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
