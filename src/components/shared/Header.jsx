// // -------------------------------Start: 46_1 ---------------------------------------
// // (4)st
// import React from 'react';

// const Header = () => {
//     return (
//         <div>
//             Header
//         </div>
//     );
// };

// export default Header;
// // (4)en then create Navbar.jsx file in shared folder
// // ---------------------End:46_1-(1) to () --------------------------------
// -------------------------------Start: 46_2 ---------------------------------------

import Image from 'next/image';
import React from 'react';
// (14)
import logo from "@/assets/logo.png"
// ./src/
// import logo from "./../../assets/logo.png"
// (18)
import { compareAsc, format } from "date-fns";
const Header = () => {
    return (
        <div className="text-center py-8 space-y-2">
            {/* Header */}
            {/* (15)st commit previous */}
            <Image src={logo} width={300} height={300} alt="logo" className="mx-auto"/>
            <p>Journalism Without Fear or Favour</p>
            {/* <p>Date</p> */}
            {/* (16)commit previous */}
            {/* <p>format(new Date(2014, 1, 11), "yyyy-MM-dd");</p> */}
            {/* (17) */}
            {/* <p>{format(new Date(), "yyyy-MM-dd")}</p> */}
            {/* (18)st */}
            <p>{format(new Date(), "EEEE, MMMM dd, yyyy")}</p>
            {/* (18)en then create not-found.jsx file in app folder*/}
            {/* (15)en then install date-fns*/}
            

        </div>
    );
};

export default Header;

// ---------------------End:46_2-(1) to () --------------------------------