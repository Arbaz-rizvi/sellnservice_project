'use client'
import React, { useState } from 'react'
import './userprofiledetail.scss'
import Image from 'next/image';
// import { Session } from "next-auth";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { signOut } from "next-auth/react";
import { EditAddressModal } from '../UserModal/EditAddressModal';
import { useSession } from 'next-auth/react';
import { UserUpdateDetailsModal } from '../UserModal/UserUpdateModal';
import { ChangePasswordModal } from '../UserModal/ChangePasswordModal';
import { DeleteAccountModal } from '../UserModal/DeleteAccountModal';

// interface UserProps {
//   session: Session | null;


export const UserProfileDetail = () => {
  const { data: session } = useSession();
  const [isAddressModal, setIsAddressModal] = useState(false);
  const [isUserDetailModal, setIsUserDetailModal] = useState(false);
  const [isDeleteAccountModal, setIsDeleteAccountModal] = useState(false);
  const [isPasswordChangeModal, setIsPasswordChangeModal] = useState(false);
  const openAddressModal = () => setIsAddressModal(true);
  const closeAddressModal = () => setIsAddressModal(false);
  const openUserDetailModal = () => setIsUserDetailModal(true);
  const closeUserDetailModal = () => setIsUserDetailModal(false);
  const openDeleteModal = () => setIsDeleteAccountModal(true);
  const closeDeleteModal = () => setIsDeleteAccountModal(false);
  const openPasswordModal = () => setIsPasswordChangeModal(true);
  const closePasswordModal = () => setIsPasswordChangeModal(false);

  return (
    <div className='user-profile-detail-container' >
      <div className='inner-user-profile-detail-container'>
        <div className='user-header-container'>
          <h3>My Profile</h3>
        </div>
        <div className='user-body-container'>
          <div className='user-detail-container'>
            <div className='inner-user-detail-container'>
              <div className='user-detail'>
                <div className='icon-container'>
                  <FontAwesomeIcon icon={faUser} className='icon-design' />

                </div>
                <div className='user-info-container'>
                  <span>{session?.user.name}</span>
                </div>
              </div>

              <div className='user-detail'>
                <div className='icon-container'>
                  <FontAwesomeIcon icon={faEnvelope} className='icon-design' />

                </div>
                <div className='user-info-container'>
                  <span>{session?.user.email}</span>
                </div>
              </div>

              <div className='user-detail'>
                <div className='icon-container'>
                  <FontAwesomeIcon icon={faPhone} className='icon-design' />

                </div>
                <div className='user-info-container'>
                  <span>+91 {session?.user.phone_number}</span>
                </div>
              </div>
              <div className='user-buttons-container'>
                <button style={{ backgroundColor: "#ebb044", color: "black" }} onClick={openPasswordModal}>Change Password</button>
                <button onClick={() => signOut()} style={{ backgroundColor: "#394b38", color: "white" }}>Logout</button>
                <button style={{ backgroundColor: "red" }} onClick={openDeleteModal}>Delete Account</button>
              </div>
            </div>
          </div>
          <div className='user-profile-image-container'>
            <div className='image-container'>
              <Image
                src="/images/avatar7.png"
                alt="Phone images"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
              />
            </div>
            <div className='update-details-button-container'>
              <button onClick={openUserDetailModal}>Update Details</button>
              <button style={{ backgroundColor: "#ebb044", color: "black" }} onClick={openAddressModal}>Manage Addresses</button>
            </div>
          </div>
        </div>


        <DeleteAccountModal isOpen={isDeleteAccountModal} closeModal={closeDeleteModal} />
        <ChangePasswordModal isOpen={isPasswordChangeModal} closeModal={closePasswordModal} />
        <EditAddressModal isOpen={isAddressModal} closeModal={closeAddressModal} />
        <UserUpdateDetailsModal
          isOpen={isUserDetailModal}
          // session={session} 
          closeModal={closeUserDetailModal} />
      </div>
    </div>
  )
}

