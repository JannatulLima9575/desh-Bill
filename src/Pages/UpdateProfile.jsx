import React, { useContext, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { updateProfile } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const UpdateProfile = () => {
  const { user, setUser } = useContext(AuthContext); // Access user and setUser from context
  const navigate = useNavigate();

  const [name, setName] = useState(user?.displayName || '');
  const [photo, setPhoto] = useState(user?.photoURL || '');
  const [loading, setLoading] = useState(false);
  const [photoError, setPhotoError] = useState('');

  // Validate the photo URL format
  const isValidURL = (url) => {
    const pattern = /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|bmp))$/i;
    return pattern.test(url);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPhotoError(''); // Reset photo error before attempting the update

    // Check if the photo URL is valid
    if (photo && !isValidURL(photo)) {
      setPhotoError('Invalid photo URL. Please enter a valid image URL.');
      setLoading(false);
      return;
    }

    try {
      await updateProfile(user, {
        displayName: name,
        photoURL: photo,
      });

      // After updating profile, update the user in context
      setUser({
        ...user,
        displayName: name,
        photoURL: photo,
      });

      toast.success('✅ Profile updated successfully!');
      navigate('/profile');
    } catch (error) {
      toast.error('❌ Failed to update profile');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4 text-center">Update Profile</h2>
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Display Name</label>
          <input
            type="text"
            className="input input-bordered w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Photo URL</label>
          <input
            type="text"
            className={`input input-bordered w-full ${photoError ? 'border-red-500' : ''}`} // Red border for error
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />
          {photoError && (
            <p className="text-xs text-red-500 mt-1">{photoError}</p>
          )}
        </div>

        <div className="text-center">
          <button
            type="submit"
            className={`btn btn-primary ${loading ? 'loading' : ''}`} // Add loading class for better UX
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">Live Preview:</p>
        <img
          src={photo || 'https://i.ibb.co/2kRZnsT/avatar.png'}
          alt="Preview"
          className="w-20 h-20 mx-auto mt-2 rounded-full"
        />
      </div>
    </div>
  );
};

export default UpdateProfile;