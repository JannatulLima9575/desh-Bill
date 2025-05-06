import React from 'react';
import { Outlet } from 'react-router';
import Navbar from './../Components/Navbar/Navbar';

const AuthLayout = () => {
    return (
        <header>
            <Outlet/>
        </header>
    );
};

export default AuthLayout;