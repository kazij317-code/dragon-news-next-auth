// // -------------------------------Start: 46_6 ---------------------------------------
// // (6)st
// import LeftSidebar from '@/components/homepage/news/LeftSidebar';
// import RightSidebar from '@/components/homepage/news/RightSidebar';
// import { getCategories, getNewsByCategoryId } from '@/lib/data';
// import React from 'react';

// // (13)st from page.js file
// // async function getCategories() {
// //     const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
// //     const data = await res.json();
// //     return data.data;
// // };

// // async function getNewsByCategoryId(category_id) {
// //     const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
// //     const data = await res.json();
// //     return data.data;
// // }
// // (13)en then in page.js file
// // (28) then create data.js file creating lib folder in src folder and cut (13) to data.js file

// // const NewsCategoryPage = () => {
// // (7)st
// const NewsCategoryPage = async ({ params }) => {
//     // const paramsRes = await params;
//     // (8)commit previous
//     const { id } = await params;
//     // console.log(paramsRes, "paramsRes");
//     // (9)commit previous then in page.js file
//     console.log(id, "paramsRes");
//     // (7)en

//     // (15) copy from page.js file
//     const categories = await getCategories();//(32)getCategories + enter
//     // (17) copy from page.js file
//     // const news = await getNewsByCategoryId("01");
//     // (18)commit (17)
//     const news = await getNewsByCategoryId(id);//(33)getNewsByCategoryId + enter. then (start: 46_7) create NewsCard.jsx file in news folder in homepage folder

//     return (
//         // <div>
//         //     News by Category
//         // </div>
//         // (11)st copy from page.js file commit previous
//         <div className="container mx-auto grid grid-cols-12 gap-4 my-15">

//             <div className="col-span-3 text-center">
//                 {/* <LeftSidebar categories={categories} activeId={"01"} /> */}
//                 {/* (20) then page.js file*/}
//                 <LeftSidebar categories={categories} activeId={id} />
//             </div>

//             {/* <div className="font-bold bg-purple-100 col-span-6 text-center"> */}
//             {/* (26)commit previous */}
//             <div className="font-bold col-span-6">
//                 {/* All News */}
//                 {/* (25) */}
//                 <h2 className="font-bold text-lg">News by category</h2>

//                 {/* <div className="space-y-4"> */}
//                 {/* (27) */}
//                 <div className="space-y-4 mt-6">
//                     {/* {news.map((n) => {
//                         return <div key={n._id} className="p-6 rounded-md border">{n.title}</div>
//                     })} */}

//                     {/* (19)st commit previous */}
//                     {news.length > 0 ? news.map((n) => {
//                         return <div key={n._id} className="p-6 rounded-md border">{n.title}</div>
//                     }) : <h2 className="font-bold text-4xl text-center my-7">No news found!</h2>}
//                     {/* (19)en */}
//                 </div>

//             </div>

//             <div className="col-span-3">
//                 <RightSidebar />
//             </div>

//         </div>
//         // (11)en then in page.js file

//     );
// };

// export default NewsCategoryPage;
// // (6)en
// // ---------------------End:46_6-(1) to () --------------------------------
// -------------------------------Start: 46_7 ---------------------------------------

import LeftSidebar from '@/components/homepage/news/LeftSidebar';
import NewsCard from '@/components/homepage/news/NewsCard';
import RightSidebar from '@/components/homepage/news/RightSidebar';
import { getCategories, getNewsByCategoryId } from '@/lib/data';
import React from 'react';


const NewsCategoryPage = async ({ params }) => {

    const { id } = await params;
    console.log(id, "paramsRes");

    const categories = await getCategories();
    const news = await getNewsByCategoryId(id);

    return (

        <div className="container mx-auto grid grid-cols-12 gap-4 my-15">

            <div className="col-span-3 text-center">
                <LeftSidebar categories={categories} activeId={id} />
            </div>

            {/* <div className="font-bold col-span-6"> */}
            {/* (6) then in NewsCard.jsx file*/}
            <div className="col-span-6">

                <h2 className="font-bold text-lg">News by category</h2>

                <div className="space-y-4 mt-6">

                    {news.length > 0 ? news.map((n) => {
                        return (
                        // <div key={n._id} className="p-6 rounded-md border">{n.title}
                        // </div>
                        // (4)st
                        <NewsCard key={n._id} news={n}>
                        </NewsCard>
                            // (4)en then in NewsCard.jsx file
                        )
                    }) : (<h2 className="font-bold text-4xl text-center my-7">No news found!</h2>)}

                </div>

            </div>
            <div className="col-span-3">
                <RightSidebar />
            </div>

        </div>

    );
};

export default NewsCategoryPage;

// ---------------------End:46_7-(1) to () --------------------------------