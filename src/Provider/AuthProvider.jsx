import React, { createContext, useState } from 'react';

export const AuthContext = createContext();
const AuthProvider = ({children}) => {
    const [user, setUser] = useState({
        name:"lima",
        email: "lima123@gmail.com",
    });
    const authData = {
        user,
        setUser,
    }
    return <AuthContext value={authData}>
        {children}
    </AuthContext>;
};

export default AuthProvider;