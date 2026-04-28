// -------------------------------Start: 46_5 ---------------------------------------
// (2)st
import Link from 'next/link';
import React from 'react';

// const LefSidebar = () => {
    // (4) then in pag.js file
// const LeftSidebar = ({categories}) => {
    // (6)
const LeftSidebar = ({categories, activeId}) => {
    return (
        <div>
            {/* (3)st copy from page.js file*/}
            <h2 className="font-bold text-lg">All categories</h2>
            <ul className="flex flex-col gap-3 mt-6">
                {categories.news_category.map(category => {
                    return (
                    // <li 
                    // key={category.category_id} className="bg-slate-100 p-2 rounded-md font-bold text-center text-md">{category.category_name}
                    // </li>)
                    // (7)st commit previous
                    <li 
                    // (11) delete p-2
                    key={category.category_id} className={`${activeId === category.category_id && "bg-slate-100"} rounded-md font-bold text-center text-md`}>
                        {/* {category.category_name} */}
                        {/* (9)st */}
                        {/* <Link href={`/category/${category.category_id}`}> */}
                        {/* (10) then install react-icon and create RightSidebar.jsx file in news folder in homepage folder */}
                        {/* <Link href={`/category/${category.category_id}`} className="block !bg-green-500 p-2"> */}
                        <Link href={`/category/${category.category_id}`} className="block p-2">
                        {" "}
                        {category.category_name}
                        </Link>
                        {/* (9)en */}
                        
                    </li>)
                    // (7)en then in page.js file
                })}
            {/* (3)en */}
            </ul>
        </div>
    );
};

export default LeftSidebar;
// (2)en
// ---------------------End:46_5-(1) to () --------------------------------
