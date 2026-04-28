// // -------------------------------Start: 46_6 ---------------------------------------
// // (29)st
// // async function getCategories() {
// // (30)
// export async function getCategories() {
//     const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
//     const data = await res.json();
//     return data.data;
// };

// // async function getNewsByCategoryId(category_id) {
// // (31) then in page.jsx file in [id] folder
// export async function getNewsByCategoryId(category_id) {
//     const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
//     const data = await res.json();
//     return data.data;
// }
// // (29)en
// // ---------------------End:46_6-(1) to () --------------------------------
// -------------------------------Start: 46_8 ---------------------------------------
export async function getCategories() {
    const res = await fetch('https://openapi.programming-hero.com/api/news/categories');
    const data = await res.json();
    return data.data;
};


export async function getNewsByCategoryId(category_id) {
    const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
    const data = await res.json();
    return data.data;
}
// (4)st
export async function getNewsDetailsById(news_id) {
    const res = await fetch(`https://openapi.programming-hero.com/api/news/${news_id}`);
    const data = await res.json();
    // return data.data;
    // (6) then in page.jsx file in [id] folder in news folder
    return data.data[0];
}
// (4)en then in page.jsx file in [id] folder in news folder

// ---------------------End:46_8-(1) to () --------------------------------