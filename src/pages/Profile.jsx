import React, { useEffect, useState } from 'react';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import './Profile.css';

const Profile = () => {
  const auth = getAuth();
  const user = auth.currentUser;

  const [profileData, setProfileData] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfileData(docSnap.data());
        }
      }
    };

    fetchProfile();
  }, [user]);

  const handleResetPassword = async () => {
    if (user?.email) {
      try {
        await sendPasswordResetEmail(auth, user.email);
        setMessage('🔐 Password reset email sent!');
      } catch (error) {
        console.error('Error sending password reset email:', error);
        setMessage('❌ Failed to send reset email.');
      }
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>👤 Your Profile</h2>
        {profileData ? (
          <>
           <img
  src={profileData.photoURL || "https://i.ibb.co/xJm7mNf/user-avatar.png"}
  alt="Profile"
  className="profile-pic"
/>

            <p><strong>Email:</strong> {profileData.email}</p>
            <p><strong>UID:</strong> {profileData.uid}</p>
            <p><strong>Joined:</strong> {profileData.createdAt.toDate().toLocaleString()}</p>

            <button className="reset-btn" onClick={handleResetPassword}>
              🔁 Reset Password
            </button>
            {message && <p className="status-message">{message}</p>}
          </>
        ) : (
          <p>Loading profile...</p>
        )}
      </div>
    </div>
  );
};

export default Profile;
