"use client"
import React from 'react'
import { Session } from 'next-auth';
import "./mybutton.scss"
import Link from 'next/link'


interface ButtonProps {
    session: Session | null;
    openLoginModal: () => void;
    status: "loading" | "authenticated" | "unauthenticated";
    onClick: () => void;
}

export const MyButton = ({ openLoginModal, session, status, onClick }: ButtonProps) => {
    // const { data: session, status } = useSession();

    return (
        <div className="my-button">
            {session?.user ? (
                <Link onClick={onClick} href="/profile" className='profile-nav-container'>
                    <span>Hi, {session.user.name.length > 5
                        ? session.user.name.slice(0, 5) + ".."
                        : session.user.name}</span>
                </Link>
            ) : (
                // If the user is not logged in, show the login button
                <button onClick={() => {
                    openLoginModal();
                    onClick();
                }}
                    className='btn-dsgn'
                >
                    {/* <span>Login</span> */}
                    {status === "loading" ? (

                        <div className="loader"></div>
                    ) : (
                        <span>Login</span>
                    )}
                </button>
            )}
        </div>

    )
}
