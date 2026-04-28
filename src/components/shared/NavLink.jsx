// -------------------------------Start: 46_3 ---------------------------------------
// (19)
'use client'
// (14)st
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

// const NavLink = () => {
    // (15)commit previous
// const NavLink = ({href, children}) => {
    // (20)
const NavLink = ({href, children, className}) => {
    // (18)st
    const pathname = usePathname();
    console.log(pathname, "pathname");
     // (18)en
    //  (20)
    const isActive = href === pathname
   
    return (
        
            // (16)st
            // <Link href={href}>
            // (21)
            // <Link href={href} className={`${isActive ? "border-b-2 border-b-purple-500" : ""}`}>
            // (22) st commit (21)
            <Link href={href} className={`${isActive ? "border-b-2 border-b-purple-500" : ""} ${className}`}>
                {/* (22) en then in Navbar.jsx file  */}
                {children}
            </Link>
            // (16)en then in Navbar.jsx file
        
    );
};

export default NavLink;
// (14)en
// ---------------------End:46_3-(1) to () --------------------------------