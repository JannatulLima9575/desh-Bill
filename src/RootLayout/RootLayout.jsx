import React from 'react';
import { Outlet } from 'react-router';
import Home from '../Pages/Home';
import Navbar from '../Components/Navbar/Navbar';
import Hero from '../Components/Hero/Hero';

const RootLayout = () => {
    return (
        <div className='bg-blue-50'> 
            <Navbar/>
            
            <div className='bg-[#E0F2FE]'>
            <Outlet>
                <Hero/>
            </Outlet>
            </div>
        </div>
    );
};

export default RootLayout;