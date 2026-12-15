"use client";

import React, { useState } from "react";
import {
    Button,
    Dialog,
    DialogBody,
    DialogFooter,
} from "@material-tailwind/react";
import "./cancelordermodel.scss"
import { useSession } from "next-auth/react";
import { cancelOrderAction } from "@/app/api/order/orders";

interface CancelOrderModalProps {
    handleClose: () => void;
    isModal: boolean;
    orderId?: string;
}

export const CancelOrderModal = ({

    handleClose,
    isModal,
    orderId
}: CancelOrderModalProps) => {


    const { data: session } = useSession();

    const [reason, setReason] = useState("");
    const [loading, setLoading] = useState(false);

    const handleCancelOrder = async () => {
        if (!session || !orderId) return;

        try {
            setLoading(true);

            const result = await cancelOrderAction({
                id: orderId,
                reason: reason,
                token: session.accessToken,
            });

            console.log(result.message);

            handleClose();
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    return (
        <>
            {(
                <Dialog
                    placeholder="true"
                    className="cancel-order-dialog"
                    open={isModal}
                    handler={handleClose}
                    animate={{
                        mount: { scale: 1, y: 0 },
                        unmount: { scale: 0.9, y: -100 },
                    }}
                    onPointerEnterCapture={() => { }}
                    onPointerLeaveCapture={() => { }}
                >
                    <DialogBody
                        placeholder="true"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                    >
                        <div className="dialog-body-container">
                            <div className="cancel-title-container">
                                <span>Cancel Order</span>

                                <h2>
                                    Are you sure you want to cancel this order?
                                    <br />
                                    This action cannot be undone.
                                </h2>

                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        handleCancelOrder();
                                    }}
                                >
                                    <textarea
                                        name="reason"
                                        id="reason"
                                        placeholder="Reason for cancellation"
                                        value={reason}
                                        onChange={(e) => setReason(e.target.value)}
                                    ></textarea>

                                    <br />

                                    <Button
                                        type="submit"
                                        placeholder="true"
                                        className="cancel-btn"
                                        onPointerEnterCapture={() => { }}
                                        onPointerLeaveCapture={() => { }}
                                    >
                                        {loading ? (
                                            <span>Loading...</span>
                                        ) : (
                                            <span>Confirm Cancel</span>
                                        )}
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </DialogBody>

                    <DialogFooter
                        placeholder="true"
                        className="footer-container"
                        onPointerEnterCapture={() => { }}
                        onPointerLeaveCapture={() => { }}
                    >
                        <Button
                            placeholder="true"
                            className="close-btn"
                            onClick={handleClose}
                            onPointerEnterCapture={() => { }}
                            onPointerLeaveCapture={() => { }}
                        >
                            <span>Close</span>
                        </Button>
                    </DialogFooter>
                </Dialog>
            )}
        </>
    );
};