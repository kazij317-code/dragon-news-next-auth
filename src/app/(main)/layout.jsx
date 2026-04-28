// // -------------------------------Start: 46_2 ---------------------------------------
// // (4)st
// import Header from '@/components/shared/Header';
// import Navbar from '@/components/shared/Navbar';
// import React from 'react';

// // const MainLayout = () => {
//     // (8)
// const MainLayout = ({children}) => {
//     return (
//         <div>
//             {/* (7)st */}
//             <Header />
//             <Navbar />
//             {/* (7)en */}
//             {/* (9) create layout.jsx file in (auth)folder*/}
//             {children}
//         </div>
//     );
// };

// export default MainLayout;
// // (4)en then in layout.js file
// // ---------------------End:46_2-(1) to () --------------------------------
// -------------------------------Start: 46_3 ---------------------------------------

import BreakingNews from '@/components/shared/BreakingNews';
import Header from '@/components/shared/Header';
import Navbar from '@/components/shared/Navbar';
import React from 'react';


const MainLayout = ({children}) => {
    return (
        <div>
           
            <Header />
            {/* (2) then in BreakingNews.jsx file*/}
            <BreakingNews />
            <Navbar />
            
            {children}
        </div>
    );
};

export default MainLayout;
 
// ---------------------End:46_2-(1) to () --------------------------------