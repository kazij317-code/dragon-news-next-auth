// // -------------------------------Start: 46_2 ---------------------------------------
// // (3)st
// import React from 'react';

// const NewsDetailsPage = () => {
//     return (
//         <div>
//             News Details page
//         </div>
//     );
// };

// export default NewsDetailsPage;
// // (3)en then create (auth) folder in app folder and move login and register folder to it.Also create (main) folder in app folder and move news folder and home page.js file to it. then create layout.jsx file in (main) folder.
// // ---------------------End:46_2-(1) to () --------------------------------
// // -------------------------------Start: 46_8 ---------------------------------------
// import RightSidebar from '@/components/homepage/news/RightSidebar';
// import { getNewsDetailsById } from '@/lib/data';
// import Image from 'next/image';
// import Link from 'next/link';
// import React from 'react';
// import { CiBookmark, CiShare2 } from 'react-icons/ci';
// import { FaArrowLeft, FaEye, FaStar } from 'react-icons/fa';

// // const NewsDetailsPage = () => {
// // (1)st
// // const NewsDetailsPage = ({params}) => {
// //     console.log(params, "params");
// // (1)en
// // (2)st commit (1)
// // const NewsDetailsPage = async ({params}) => {
// //     const paramsRes = await params
// //     console.log(paramsRes, "params");
// // (2)en

// // (3)st commit (2)
// const NewsDetailsPage = async ({ params }) => {
//     const { id } = await params
//     // console.log(id, "params");
//     // (3)en then in data.js file in lib folder
//     // (5)st
//     const news = await getNewsDetailsById(id)
//     console.log(news, "news")
//     // (5)en then in data.js file

//     return (
//         // <div>
//         //     News Details page
//         // </div>
//         // (7)st commit previous and copy from NewsCard.jsx file
//         // <div className="container mx-auto my-8">
//         // (8)
//         <div className="container mx-auto grid grid-cols-12 gap-4">
//             {/* <div className="col-span-1">

//             </div> */}
//             <div className="card bg-base-100 shadow-sm col-span-9">
//                 <div className="card-body">
//                     {/* (11)st commit it*/}
//                     {/* <div className="flex justify-between items-center bg-slate-200 p-4">
//                                 <div className="flex gap-1 items-center">
                                   
//                                     <Image src={news.author?.img} alt={news.author?.name} height={40} width={40} className="rounded-full" />
            
//                                     <div>
//                                         <h2 className="font-semibold">{news.author?.name}</h2>
//                                         <p className="text-xs">{news.author?.published_date}</p>
//                                     </div>
                                   
//                                 </div>
                              
//                                 <div className="flex justify-between items-center">
//                                     <CiBookmark className="text-xl" />
//                                     <CiShare2 className="text-xl" />
//                                 </div>
                               
//                             </div> */}
//                     {/* (11)en */}

//                     <h2 className="card-title">{news.title}</h2>

//                     <figure>
//                         <Image src={news.image_url} alt={news.title} width={300} height={300} className="w-full" />
//                     </figure>
//                     {/* <p className="line-clamp-3">{news.details}</p> */}
//                     {/* (9) */}
//                     <p className="">{news.details}</p>

//                     <div>
//                         {/* <Link href={`/news/${news._id}`}> */}
//                         {/* (13) */}
//                         <Link href={`/category/${news.category_id}`}>
//                             {/* <button className="btn">Read More</button> */}
//                             {/* (12) st*/}
//                             <button className="btn bg-red-500 text-white"><FaArrowLeft />All news in this category</button>
//                             {/* (12) en*/}
//                         </Link>
//                         {/* (10)st commit it */}
//                         {/* <div className="flex items-center justify-between gap-2 mt-3 border-t border-gray-200 py-2">
//                                     <h2 className="flex items-center gap-2">
//                                         <FaStar className="text-red-500"/>
//                                         <FaStar className="text-red-500"/>
//                                         <FaStar className="text-red-500"/>
//                                         <FaStar className="text-red-500"/>
//                                         <FaStar className="text-red-500"/>
                                        
//                                         {news.rating.number}
//                                     </h2>
//                                     <h2 className="flex items-center gap-2">
//                                         <FaEye />
//                                         {news.total_view}
//                                     </h2>
//                                 </div>   */}
//                         {/* (10)en */}
//                     </div>
//                 </div>
//             </div>
//             {/* (14)st */}
//             <div className="col-span-3">
//                 <RightSidebar />
//             </div>
//             {/* (14)en then (start: 46_9) in layout.js file */}
//         </div>
//         // (7)en
//     );
// };

// export default NewsDetailsPage;

// // ---------------------End:46_8-(1) to () --------------------------------
// -------------------------------Start: 46_9 ---------------------------------------

import RightSidebar from '@/components/homepage/news/RightSidebar';
import { getNewsDetailsById } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaArrowLeft } from 'react-icons/fa';

// (4)st
// export const metadata = {
//     title: "Dragon News - details",
// };
// (4)en 

// // (5)st commit (4)
// export const generateMetadata = ({params}) => {
//     console.log(params, "params");
    
// }
// // (5)en
// (6)st commit (5)
export const generateMetadata = async ({params}) => {
    const {id} = await params
    // console.log(id, "params");

    // (7)st
    const news = await getNewsDetailsById(id)
    console.log(news, "news")
    // (7)en

    // (8)st
    return {
        title: news.title,
        description: news.details,
    };
    // (8)en
    
}
// (6)en

const NewsDetailsPage = async ({ params }) => {
    const { id } = await params
    
    const news = await getNewsDetailsById(id)
    // console.log(news, "news")
    
    return (
        
        <div className="container mx-auto grid grid-cols-12 gap-4">
           
            <div className="card bg-base-100 shadow-sm col-span-9">
                <div className="card-body">
                    

                    <h2 className="card-title">{news.title}</h2>

                    <figure>
                        <Image src={news.image_url} alt={news.title} width={300} height={300} className="w-full" />
                    </figure>
                    
                    <p className="">{news.details}</p>

                    <div>
                        
                        <Link href={`/category/${news.category_id}`}>
                            
                            <button className="btn bg-red-500 text-white"><FaArrowLeft />All news in this category</button>
                            
                        </Link>
                        
                    </div>
                </div>
            </div>
           
            <div className="col-span-3">
                <RightSidebar />
            </div>
           
        </div>
        
    );
};

export default NewsDetailsPage;

// ---------------------End:46_9-(1) to () --------------------------------