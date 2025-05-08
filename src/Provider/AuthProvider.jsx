import React, { createContext, useEffect, useState } from 'react';
import { auth, googleProvider } from './../Firebase/Firebase.config';
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);  
  const [loading, setLoading] = useState(true);

  const [balance, setBalance] = useState(10000);

  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signInWithGoogle = () => {
    return signInWithPopup(auth, googleProvider);
  };

  const updateUserProfile = async (name, photo) => {
    if (user) {
      try {
        await updateProfile(user, {
          displayName: name,
          photoURL: photo,
        });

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
      setUser(currentUser);
      setLoading(false);
    });

    return () => unSubscribe();
  }, []);

  const authData = {
    user,
    setUser,
    createUser,
    updateUserProfile,
    signIn,
    signInWithGoogle,
    loading,
    setLoading,
    balance,
    setBalance,
  };

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;