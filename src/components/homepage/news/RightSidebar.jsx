// -------------------------------Start: 46_5 ---------------------------------------
// (11)st
import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSidebar = () => {
    return (
        <div>
            {/* (12)st */}
            {/* <h2>Login with</h2> */}
            {/* (16) then (start: 46_6) in page.js file in news folder in (main) folder*/}
            <h2 className="font-bold text-lg mb-4">Login with</h2>
            {/* <button><FaGoogle />Login with google</button>
            <button><FaGithub />Login with github</button> */}
            {/* (15)st commit previous*/}
            <div className="flex flex-col gap-2">
            <button className="btn border-blue-500 text-blue-500"><FaGoogle />Login with google</button>
            <button className="btn"><FaGithub />Login with github</button>
            </div>
            {/* (15)en */}
            {/* (12)st then in page.js file */}
        </div>
    );
};

export default RightSidebar;
// (11)en
// ---------------------End:46_5-(1) to () --------------------------------