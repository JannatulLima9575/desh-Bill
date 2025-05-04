import React from 'react';
import { Outlet } from 'react-router';
import Home from '../Pages/Home';
import Navbar from '../Components/Navbar/Navbar';

const RootLayout = () => {
    return (
        <div className='w-11/12 mx-auto'> //#1E3A8A #E0F2FE 	#F9FAFB #38BDF8 #64748B #1E40AF #E2E8F0
            <Navbar/>
            <Outlet></Outlet>
        </div>
    );
};

export default RootLayout;