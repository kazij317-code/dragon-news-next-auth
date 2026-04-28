// -------------------------------Start: 46_2 ---------------------------------------
// (10)st
import Navbar from '@/components/shared/Navbar';
import React from 'react';
import { montserrat } from '../layout';

// const AuthLayout = () => {
    // (12)
const AuthLayout = ({children}) => {
    return (
        // <div>
        // (27) then (start: 46_3) create BreakingNews.jsx file in shared folder in components folder
        <div className={`${montserrat.className}`}>
           {/* (11)  */}
           <Navbar/>
           {/* (13) then in Header.jsx file */}
           {children}
        </div>
    );
};

export default AuthLayout;
// (10)en
// ---------------------End:46_2-(1) to () --------------------------------