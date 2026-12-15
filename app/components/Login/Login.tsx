"use client";

import "./login.scss"
import React from 'react'
import { MyButton } from '../SellNServiceButton/MyButton'
// import { LoginModal } from '../Modal/LoginModal';
import { Session } from 'next-auth';
import { LoginModal2 } from "../Modal/LoginModal2";

interface LoginProps {
    session: Session | null;
    status: "loading" | "authenticated" | "unauthenticated";
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
    onMenuClose: () => void;
}


export const Login = ({ session, status, onOpen, isOpen, onClose,onMenuClose }: LoginProps) => {
    // const [isLoginModalOpen, setLoginModalOpen] = useState(false);

    // const openLoginModal = () => setLoginModalOpen(true);
    // const closeLoginModal = () => setLoginModalOpen(false);

    return (
        <div >
            <MyButton openLoginModal={onOpen} session={session} status={status} onClick={onMenuClose}/>
            <div>
                {/* <LoginModal isOpen={isOpen} closeModal={onClose} /> */}
                <LoginModal2 isOpen={isOpen} closeModal={onClose} />
            </div>
        </div>
    )
}
