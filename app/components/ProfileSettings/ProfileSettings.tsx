import React, { useState } from 'react'
import "./profilesettings.scss"
import { EditAddressModal } from '../UserModal/EditAddressModal'
import { ChangePasswordModal } from '../UserModal/ChangePasswordModal';
import { signOut } from 'next-auth/react';
import { UserUpdateDetailsModal } from '../UserModal/UserUpdateModal';
import { DeleteAccountModal } from '../UserModal/DeleteAccountModal';
export const ProfileSettings = () => {

    const [isAddressModal, setIsAddressModal] = useState(false);
    const [isPasswordChangeModal, setIsPasswordChangeModal] = useState(false);
    const [isDeleteAccountModal, setIsDeleteAccountModal] = useState(false);
    const [isUserDetailModal, setIsUserDetailModal] = useState(false);

    const openAddressModal = () => setIsAddressModal(true);
    const closeAddressModal = () => setIsAddressModal(false);
    const openPasswordModal = () => setIsPasswordChangeModal(true);
    const closePasswordModal = () => setIsPasswordChangeModal(false);
    const openUserDetailModal = () => setIsUserDetailModal(true);
    const closeUserDetailModal = () => setIsUserDetailModal(false);
    const openDeleteModal = () => setIsDeleteAccountModal(true);
    const closeDeleteModal = () => setIsDeleteAccountModal(false);


    return (
        <div className='profile-setting-container'>
            <h3>Account Settings</h3>
            <div className="edit-profile-container">
                <p>Edit Profile</p>
                <span>Your profile, your identity.</span>
                <div className="button-container">
                    <button onClick={openUserDetailModal}>Update Details</button>
                    <button onClick={openAddressModal}>Edit Address</button>
                    <button onClick={openPasswordModal}>Change Password</button>
                    <button onClick={openDeleteModal}>Delete Account</button>
                    <button onClick={() => signOut({ callbackUrl: "/" })} >Logout</button>
                </div>

            </div>
            <div className="delete-button-container">
                <p>Danger Zone</p>
                <span>Once you delete your account, there is no going back. Please be certain.</span>
                <div className="button-container">
                    <button onClick={openDeleteModal}>Delete Account</button>

                </div>
            </div>

            <EditAddressModal isOpen={isAddressModal} closeModal={closeAddressModal} />
            <ChangePasswordModal isOpen={isPasswordChangeModal} closeModal={closePasswordModal} />
            <UserUpdateDetailsModal
                isOpen={isUserDetailModal}
                // session={session} 
                closeModal={closeUserDetailModal} />
            <DeleteAccountModal isOpen={isDeleteAccountModal} closeModal={closeDeleteModal} />
        </div>
    )
}