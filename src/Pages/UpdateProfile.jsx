import React, { useContext, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { getAuth, updateProfile } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const UpdateProfile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    const auth = getAuth();

    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoURL,
      });

      // লোকালি ইউজার আপডেট করা
      setUser({ ...auth.currentUser });

      alert("Profile updated successfully!");
      navigate("/profile");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update profile.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label>Name:</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className="input input-bordered w-full" />
        </div>
        <div>
          <label>Photo URL:</label>
          <input type="text" value={photoURL} onChange={e => setPhotoURL(e.target.value)} className="input input-bordered w-full" />
        </div>
        <button type="submit" className="btn btn-primary w-full">Update Information</button>
      </form>
    </div>
  );
};

export default UpdateProfile;
