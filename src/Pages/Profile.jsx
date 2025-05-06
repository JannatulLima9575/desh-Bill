import React, { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow text-center">
      <img src={user?.photoURL || 'https://i.ibb.co/2kRZnsT/avatar.png'} alt="Profile" className="w-24 h-24 mx-auto rounded-full" />
      <h2 className="text-xl font-semibold mt-4">{user?.displayName || 'Anonymous'}</h2>
      <p className="text-gray-600">{user?.email}</p>
      <Link to="/profile/update">
        <button className="btn btn-primary mt-6">Update Profile</button>
      </Link>
    </div>
  );
};

export default Profile;
