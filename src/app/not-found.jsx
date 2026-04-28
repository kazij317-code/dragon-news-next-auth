// -------------------------------Start: 46_2 ---------------------------------------
// (19)st
import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className="h-[80vh] flex justify-center items-center flex-col gap-4">
            <h2 className="font-bold text-5xl text-purple-500">This page is not found</h2>
            {/* (20)st */}
            {/* <button className="btn bg-purple-500 text-white">Back to Home</button> */}
            {/* (20)st */}

            {/* (21)st  commit (20)*/}
            <Link href={"/"}>
                <button className="btn bg-purple-500 text-white">Back to Home</button>
            </Link>
            {/* (21)en then layout.js file*/}
        </div>
    );
};

export default NotFound;
// (19)en
// ---------------------End:46_2-(1) to () --------------------------------