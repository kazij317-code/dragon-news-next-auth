// -------------------------------Start: 46_3 ---------------------------------------
// (1)st
import { getNewsDetailsById } from '@/lib/data';
import React from 'react';
import Marquee from 'react-fast-marquee';

// (5)st
const news = [
    {
        _id: "1",
        title: "Breaking News: Major Event Unfolds in the City",
    },
    {
        _id: "2",
        title: "Breaking News: New Policy Announced by the Government",
    },
    {
        _id: "3",
        title: "Breaking News: Sports Team Wins Championship",
    },
];
// (5)en

// const news = await getNewsDetailsById(_id)

const BreakingNews = () => {
    return (
        // <div>
        // (4)commit previous
        <div className="flex justify-between gap-4 items-center bg-gray-200 py-4 px-2 container mx-auto">
            {/* (3) */}
            <button className="btn bg-red-500 text-white">Latest News</button>
            {/* <Marquee> */}
            {/* (8-1) then in Navbar.jsx file*/}
            <Marquee pauseOnHover={true} speed={50}>
                {/* Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsum architecto vel ut itaque quis sequi quod animi similique a corporis. */}
                {/* (6)st commit previous */}
                {/* {news.map(n => {
                    return <span key={n._id}>{n.title}</span>
                })} */}
                {/* (6)en */}
                {/* or */}
                {/* (7)st commit previous */}
                {news.map(n =><span key={n._id}>{n.title}</span>)}
                {/* (7)en   */}
            </Marquee>
        </div>
    );
};

export default BreakingNews;
// (1)en then in layout.jsx file in news folder in (main) folder
// ---------------------End:46_3-(1) to () --------------------------------
