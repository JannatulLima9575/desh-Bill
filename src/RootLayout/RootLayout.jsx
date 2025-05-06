import React from 'react';
import { Outlet } from 'react-router';
import Home from '../Pages/Home';
import Navbar from '../Components/Navbar/Navbar';
import Hero from '../Components/Hero/Hero';
import Footer from '../Components/Footer/Footer';

const RootLayout = () => {
    return (
        <div className='bg-blue-50 min-h-screen flex flex-col'> 
            <Navbar/>
            <div className=' flex-1'>
            <Outlet>
                <Hero/>
            </Outlet>
            </div>
            <Footer/>
        </div>
    );
};

export default RootLayout;