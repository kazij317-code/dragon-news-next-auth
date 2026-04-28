// // -------------------------------Start: 46_7 ---------------------------------------
// // (1)st
// import Image from 'next/image';
// import Link from 'next/link';
// import React from 'react';
// import { CiBookmark, CiShare2, CiStar } from 'react-icons/ci';
// import { FaEye, FaStar } from 'react-icons/fa';

// // const NewsCard = () => {
// // (2)
// const NewsCard = ({ news }) => {
//     // (5)then in page.jsx file in [id] folder in category
//     console.log(news, "news");

//     return (
//         // <div>
//         //     {/* (3) then in page.jsx file in [id] folder in category folder */}
//         //     {news.title}
//         // </div>

//         // (7)st commit previous: copy from daisyUI: Card with bottom image
//         // <div className="card bg-base-100 w-96 shadow-sm">
//         // (16)
//         <div className="card bg-base-100 shadow-sm">
//             <div className="card-body">
//                 {/* Author info */}
//                 {/* (9)st */}
//                 {/* <div> */}
//                 {/* (15) */}
//                 {/* <div className="flex justify-between items-center"> */}
//                 {/* (17) */}
//                 <div className="flex justify-between items-center bg-slate-200 p-4">
//                     <div className="flex gap-1 items-center">
//                         {/* (10)st */}
//                         <Image src={news.author?.img} alt={news.author?.name} height={40} width={40} className="rounded-full" />

//                         {/* (10)en then in next.config.mjs */}
//                         {/* (13)st */}
//                         <div>
//                             <h2 className="font-semibold">{news.author?.name}</h2>
//                             <p className="text-xs">{news.author?.published_date}</p>
//                         </div>
//                         {/* (13)en */}
//                     </div>
//                     {/* (14)st */}
//                     <div className="flex justify-between items-center">
//                         <CiBookmark className="text-xl" />
//                         <CiShare2 className="text-xl" />
//                     </div>
//                     {/* (14)en */}
//                 </div>
//                 {/* (9)en */}

//                 {/* <h2 className="card-title">Card Title</h2> */}
//                 {/* (8) */}
//                 <h2 className="card-title">{news.title}</h2>

//                 {/* <p>A card component has a figure, a body part, and inside body there are title and actions parts</p> */}
//                 <figure>
//                     {/* <img
//                     src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
//                     alt="Shoes" /> */}
//                     {/* (18)st */}
//                     <Image src={news.image_url} alt={news.title} width={300} height={300} className="w-full" />
//                     {/* (18)en */}
//                 </figure>
//                 {/* (19) */}
//                 {/* <p>{news.details}</p> */}
//                 {/* (20) */}
//                 {/* <p className="truncate">{news.details}</p> */}
//                 <p className="line-clamp-3">{news.details}</p>
//                 {/* (21)st */}
//                 <div>

//                     <Link href={`/news/${news._id}`}>
//                         <button className="btn">Read More</button>
//                     </Link>
//                     {/* (22)st */}
//                     <div className="flex items-center justify-between gap-2 mt-3 border-t border-gray-200 py-2">
//                         <h2 className="flex items-center gap-2">
//                             <FaStar className="text-red-500"/>
//                             <FaStar className="text-red-500"/>
//                             <FaStar className="text-red-500"/>
//                             <FaStar className="text-red-500"/>
//                             <FaStar className="text-red-500"/>
                            
//                             {news.rating.number}
//                         </h2>
//                         <h2 className="flex items-center gap-2">
//                             <FaEye />
//                             {news.total_view}
//                         </h2>
//                     </div>
//                     {/* (22)en then create loading.jsx file in app folder*/}
//                 </div>
//                 {/* (21)en */}
//             </div>
//         </div>
//         // (7)en
//     );
// };

// export default NewsCard;
// // (1)en
// // ---------------------End:46_7-(1) to () --------------------------------
// -------------------------------Start: 46_8 ---------------------------------------

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2, CiStar } from 'react-icons/ci';
import { FaEye, FaStar } from 'react-icons/fa';


const NewsCard = ({ news }) => {
   
    console.log(news, "news");
    return (
       
        <div className="card bg-base-100 shadow-sm">
            <div className="card-body">
               
                <div className="flex justify-between items-center bg-slate-200 p-4">
                    <div className="flex gap-1 items-center">
                       
                        <Image src={news.author?.img} alt={news.author?.name} height={40} width={40} className="rounded-full" />

                        
                        <div>
                            <h2 className="font-semibold">{news.author?.name}</h2>
                            <p className="text-xs">{news.author?.published_date}</p>
                        </div>
                       
                    </div>
                  
                    <div className="flex justify-between items-center">
                        <CiBookmark className="text-xl" />
                        <CiShare2 className="text-xl" />
                    </div>
                   
                </div>
               
                <h2 className="card-title">{news.title}</h2>

               
                <figure>
                    
                    <Image src={news.image_url} alt={news.title} width={300} height={300} className="w-full" />
                   
                </figure>
               
                <p className="line-clamp-3">{news.details}</p>
               
                <div>

                    <Link href={`/news/${news._id}`}>
                        <button className="btn">Read More</button>
                    </Link>
                   
                    <div className="flex items-center justify-between gap-2 mt-3 border-t border-gray-200 py-2">
                        <h2 className="flex items-center gap-2">
                            <FaStar className="text-red-500"/>
                            <FaStar className="text-red-500"/>
                            <FaStar className="text-red-500"/>
                            <FaStar className="text-red-500"/>
                            <FaStar className="text-red-500"/>
                            
                            {news.rating.number}
                        </h2>
                        <h2 className="flex items-center gap-2">
                            <FaEye />
                            {news.total_view}
                        </h2>
                    </div>  
                </div>     
            </div>
        </div> 
    );
};

export default NewsCard;

// ---------------------End:46_8-(1) to () --------------------------------
