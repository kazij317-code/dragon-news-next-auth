// // -------------------------------Start: 46_2 ---------------------------------------
// // (2)st
// import React from 'react';

// const RegisterPage = () => {
//     return (
//         <div>
//             Register
//         </div>
//     );
// };

// export default RegisterPage;
// // (2)en then create page.jsx file creating [id] folder creating news folder in app folder
// // ---------------------End:46_2-(1) to () --------------------------------
// -------------------------------Start: 47_2 ---------------------------------------
// import React from 'react';

// const RegisterPage = () => {
//     return (
//         <div>
//             Register
//         </div>
        
//     );
// };

// export default RegisterPage;

// (27)st commit previous and copy all content from page.jsx file in login folder

"use client"
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

const RegisterPage = () => {
   
    const {register, handleSubmit, watch, formState: { errors }} = useForm()

    
        const handleRegisterFunc = (data) => {
            console.log(data, "data");
            // (28)st
            const {email, name, photo, password} = data;
            console.log(name, photo);
            // (28)en then (start: 47_3) install better-auth and create  .env file in root path
        
    }
    
    return (
        
        <div className="container mx-auto min-h-[80vh] bg-slate-100 flex justify-center items-center">

            <div className="p-4 rounded-xl bg-white">
                <h2 class="font-bold text-3xl text-center mb-6">Register your account</h2>
                
                <form className="space-y-4" onSubmit={handleSubmit(handleRegisterFunc)}>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Your Name</legend>
                        <input 
                        type="text" 
                        className="input"
                        name="name" 
                        {...register("name",{required: "Name field is required"})}
                        placeholder="Enter your name" />
                        {errors.name && <p className="text-red-600">{errors.name.message}</p>}
                    </fieldset>   

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Photo URL</legend>
                        <input 
                        type="text" 
                        className="input"
                        name="photo" 
                        {...register("photo",{required: "Photo field is required"})}
                        placeholder="Attach your photo" />
                        {errors.photo && <p className="text-red-600">{errors.photo.message}</p>}
                    </fieldset>        

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email address</legend>
                        <input 
                        type="email" 
                        className="input"
                        {...register("email",{required: true})}
                        placeholder="Enter you email address" />
                        {errors.email && <span className="text-blue-800">This field is required</span>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Password</legend>
                        <input 
                        type="password" 
                        className="input"
                        name="password" 
                        // {...register("password",{required: true})}
                        // or
                        {...register("password",{required: "Password field is required"})}
                        placeholder="Enter your password" />
                        {/* {errors.password && <span className="text-red-600">This field is required</span>} */}
                        {/* or */}
                        {errors.password && <p className="text-red-600">{errors.password.message}</p>}
                    </fieldset>

                    <button className="btn w-full bg-slate-800 text-white">Register</button>
                    
                </form>
                {/* <p className="mt-4 text-center">Don't Have An Account? <Link href={"/register"} className="text-red-600">Register</Link></p> */}

               
            </div>
        </div>
     

    );
};

export default RegisterPage;
// (27)en

// ---------------------End:47_2-(1) to () --------------------------------
