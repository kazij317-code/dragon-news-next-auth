// // -------------------------------Start: 46_1 ---------------------------------------
// // (5)st
// import React from 'react';

// const Navbar = () => {
//     return (
//         <div>
//             Navbar
//         </div>
//     );
// };

// export default Navbar;
// // (5)en then in layout.js file
// // ---------------------End:46_1-(1) to () --------------------------------
// -------------------------------Start: 46_3 ---------------------------------------
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
// (10)
import userAvatar from "@/assets/user.png"
import NavLink from './NavLink';

const Navbar = () => {
    return (
        // <div>
        // (11)st
        <div className="container mx-auto flex justify-between mt-6">
            <div></div>
            {/* (11)en then create page.jsx file creating about-us folder in (main) folder*/}
            {/* Navbar */}
            {/* (8-2)st commit previous */}
            <ul className="flex items-center gap-4 text-gray-700">

                {/* <li><Link href={"/"}>Home</Link></li>
                <li><Link href={"/about-us"}>About</Link></li>
                <li><Link href={"/career"}>Career</Link></li> */}
                {/* (17)st commit previous li */}
                <li><NavLink href={"/"}>Home</NavLink></li>
                <li><NavLink href={"/about-us"}>About</NavLink></li>
                {/* <li><NavLink href={"/career"}>Career</NavLink></li> */}
                {/* (23) commit previous then (start: 46_4) in page.jsx file in news folder */}
                <li><NavLink href={"/career"} className={"text-yellow-500"}>Career</NavLink></li>
                {/* (17)en then in NavLink.jsx file*/}
            </ul>
            {/* (8-2)en */}

            {/* (9)st */}
            <div className="flex items-center gap-2">
                <Image src={userAvatar} alt="User avatar" width={60} height={60} />
                <button className="btn bg-black text-white"><Link href={"/login"}>Login</Link></button>
            </div>
            {/* (9)en */}
        </div>
    );
};

export default Navbar;

// ---------------------End:46_3-(1) to () --------------------------------