import React, { createContext, useEffect, useState } from 'react';
import app from './../Firebase/Firebase.config';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, updateProfile } from "firebase/auth";

export const AuthContext = createContext();

const auth = getAuth(app);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);  // Store the current user

  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Function to update profile details (name and photo)
  const updateUserProfile = async (name, photo) => {
    if (user) {
      try {
        await updateProfile(user, {
          displayName: name,
          photoURL: photo,
        });
        // After update, forcefully update the context to reflect changes
        setUser(auth.currentUser); 
        return true;
      } catch (error) {
        console.error("Error updating profile:", error);
        return false;
      }
    }
    return false;
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);  // Set user to context on auth state change
    });

    return () => unSubscribe();
  }, []);

  const authData = {
    user,
    setUser,
    createUser,
    updateUserProfile,  // Provide updateUserProfile function to context
  };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
