// // -------------------------------Start: 46_1 ---------------------------------------
// // (1)initial setup and delete all contents from  after return(
// import Image from "next/image";







// export default function Home() {
//   return (
//     // (2) then in layout.js file
//     <h2 className="text-red-500">Homepage</h2>
//   );
// }
// // ---------------------End:46_1-(1) to () --------------------------------
// // -------------------------------Start: 46_4 ---------------------------------------

// import Image from "next/image";
// // (2)st
// async function getCategories(){
//   const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
//   const data = await res.json();
//   // return data;
// // (6)
//   return data.data;
// }
// // (2)en
// // export default function Home() {
// // (4)
// export default async function Home() {
//   // (3)
//   const categories = await getCategories();
//   // (5)
//   // console.log(categories, "categories");
//   // (7)commit (5)
//   console.log(categories.news_category, "categories");
  
//   return (
    
//     // <h2 className="text-red-500">Homepage</h2>
//     // (1)st commit previous
//         <div className="container mx-auto grid grid-cols-12 gap-4 my-15">
//           {/* <div className="font-bold text-3xl bg-green-100 col-span-3 text-center"> */}
//           {/* (9) */}
//           {/* <div className="font-bold text-3xl col-span-3 text-center"> */}
//           {/* (10) commit (9) */}
//           <div className="col-span-3 text-center">
//             {/* All categories */}
//             {/* (11)commit previous */}
//             
//             <h2 className="font-bold text-lg">All categories</h2>
            
//             {/* (8)st */}
//             <ul className="flex flex-col gap-3 mt-6">
//               {categories.news_category.map(category =>{
//                 return <li key={category.category_id} className="bg-slate-100 p-2 rounded-md font-bold text-center text-md">{category.category_name}</li>
//               })}
//             </ul>
//             
//             {/* (8)en */}
//           </div>
//           <div className="font-bold text-3xl bg-purple-100 col-span-6 text-center">All News</div>
//           <div className="font-bold text-3xl bg-yellow-100 col-span-3 text-center">Social icons</div>
//         </div>
//     // (1)en
//   );
// }
// // ---------------------End:46_4-(1) to () --------------------------------
// // -------------------------------Start: 46_5 ---------------------------------------
// import LeftSidebar from "@/components/homepage/news/LeftSidebar";
// import RightSidebar from "@/components/homepage/news/RightSidebar";

// async function getCategories(){
//   const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
//   const data = await res.json();
  
//   return data.data;
// }

// export default async function Home() {
  
//   const categories = await getCategories();
 
//   console.log(categories.news_category, "categories");
  
//   return (
    
    
//         <div className="container mx-auto grid grid-cols-12 gap-4 my-15">
         
//           <div className="col-span-3 text-center">
            
//             {/* (1)st */}
//             {/* <h2 className="font-bold text-lg">All categories</h2>
//             <ul className="flex flex-col gap-3 mt-6">
//               {categories.news_category.map(category =>{
//                 return <li key={category.category_id} className="bg-slate-100 p-2 rounded-md font-bold text-center text-md">{category.category_name}</li>
//               })}
//             </ul> */}
//             {/* (1)en and then (start: 46_5) create LeftSidebar.jsx file creating news folder creating homepage folder in component folder and move (1) */}

//             {/* (5) then in LeftSidebar.jsx file*/}
//             {/* <LeftSidebar categories={categories}/> */}
//             {/* (8)commit (5) then in LeftSidebar.jsx file*/}
//             <LeftSidebar categories={categories} activeId={"01"}/>
           
//           </div>
//           <div className="font-bold text-3xl bg-purple-100 col-span-6 text-center">All News</div>
//           {/* <div className="font-bold text-3xl bg-yellow-100 col-span-3 text-center"> */}
//           {/* (14) then in RightSidebar.jsx file*/}
//           <div className="col-span-3">
//             {/* Social icons */}
//             {/* (13)commit previous then in page.js file */}
//             <RightSidebar/>
//           </div>
//         </div>
   
//   );
// }
// // ---------------------End:46_5-(1) to () --------------------------------
// -------------------------------Start: 46_6 ---------------------------------------

import { redirect } from "next/navigation";
// (21)st delete it
// import LeftSidebar from "@/components/homepage/news/LeftSidebar";
// import RightSidebar from "@/components/homepage/news/RightSidebar";
// // (12)st copy it to page.jsx file in [id] folder in category folder
// async function getCategories(){
//   const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
//   const data = await res.json();
//   return data.data;
// };
// // (1)st
// async function getNewsByCategoryId(category_id){
//   const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
//   const data = await res.json();
//   return data.data;
// }
// // (1)en
// // (12)en
// (21)en
// (24) then page.jsx file in [id] folder
const default_category_id = "01";
export default async function Home() { //const Home = async () => {}
// (23)redirect+enter
redirect(`/category/${default_category_id}`)
// redirect(`/about-us`)
// redirect(`/career`)



  //   // (22)st commit/delete it
//   //  (14)copy it to page.jsx file in [id ] folder
//   const categories = await getCategories();
 
//   // console.log(categories.news_category, "categories");
// // (2)st
// // (16)copy it to page.jsx file in [id ] folder
// const news = await getNewsByCategoryId("01");
// console.log(news, "news");
// // (2)en
  
//   return (
//     // (10)st
//         <div className="container mx-auto grid grid-cols-12 gap-4 my-15">
          
//           <div className="col-span-3 text-center">
//             <LeftSidebar categories={categories} activeId={"01"}/>
//           </div>
          
//           {/* <div className="font-bold text-3xl bg-purple-100 col-span-6 text-center"> */}
//           {/* (4) delete:  text-3xl*/}
//           <div className="font-bold bg-purple-100 col-span-6 text-center">
//             All News
//             {/* (3)st  */}
//             {/* {news.map((n) =>{
//               return <div key={n._id}>{n.title}</div>
//             })} */}
//             {/* (3)en */}

//             {/* (5)st commit (4) */}
//             <div className="space-y-4">
//              {news.map((n) =>{
//                return <div key={n._id} className="p-6 rounded-md border">{n.title}</div>
//               })}
//             </div>
//             {/* (5)en then create page.jsx file creating [id] folder creating category folder in (main) folder */}
//           </div>
          
//           <div className="col-span-3">
//             <RightSidebar/>
//           </div>

//         </div>
//     // (10)en copy it to page.jsx file in [id ] folder in category folder
   
//   );
  // (22)en
}
// ---------------------End:46_6-(1) to () --------------------------------
