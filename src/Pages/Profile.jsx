import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setLoading(false);
    }
  }, [user]);

  // If loading, show a loading spinner or placeholder
  if (loading) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow text-center">
        <div className="w-24 h-24 mx-auto bg-gray-300 rounded-full animate-pulse"></div>
        <div className="mt-4 bg-gray-300 h-6 w-48 mx-auto animate-pulse"></div>
        <div className="mt-2 bg-gray-300 h-4 w-32 mx-auto animate-pulse"></div>
      </div>
    );
  }

  // If user is not logged in, prompt them to login or register
  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow text-center">
        <h2 className="text-xl font-semibold mt-4">You are not logged in</h2>
        <p className="text-gray-600">Please log in to view your profile</p>
        <div className="mt-6">
          <Link to="/auth/login" className="btn btn-primary">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow text-center">
      <img
        src={user?.photoURL || 'https://i.ibb.co/2kRZnsT/avatar.png'}
        alt="Profile"
        className="w-24 h-24 mx-auto rounded-full"
      />
      <h2 className="text-xl font-semibold mt-4">{user?.displayName || 'Anonymous'}</h2>
      <p className="text-gray-600">{user?.email}</p>
      <Link to="/profile/update">
        <button className="btn btn-primary mt-6">Update Profile</button>
      </Link>
    </div>
  );
};

export default Profile;
