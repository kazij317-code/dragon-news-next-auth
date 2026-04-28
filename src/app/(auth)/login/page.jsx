// // -------------------------------Start: 46_2 ---------------------------------------
// // (1)st
// import React from 'react';

// const LoginPage = () => {
//     return (
//         <div>
//             Login
//         </div>
//     );
// };

// export default LoginPage;
// // (1)en then create page.jsx file creating register folder in app folder
// // ---------------------End:46_2-(1) to () --------------------------------
// -------------------------------Start: 47_2 ---------------------------------------
// (5)
"use client"
import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

const LoginPage = () => {
    // (10)
    // const {register, handleSubmit} = useForm()
    // (17)
    // const {register, handleSubmit, formState: { errors }} = useForm()
    // (25)
    const {register, handleSubmit, watch, formState: { errors }} = useForm()

    // (3)st
    // const handleLoginFunc = (e) => {
        // (15)st
        const handleLoginFunc = (data) => {
            console.log(data, "data");
        // (15)en
        // (6)
        // e.preventDefault();
        // // (8)st
        // const email = e.target.email;
        // const password = e.target.password;
        // console.log(email, password);
        // // (8)en

        // (9)st commit previous
        // const email = e.target.email.value;
        // const password = e.target.password.value;
        // console.log(email, password);
        // (9)en

        // (12) commit (6) and (9)

    }
    // (18)
    // console.log(errors, "errors");
    // (26)st
    // console.log(watch("email"));
    // console.log(watch("password"));
    // (26)en then in page.jsx file in register folder
    
    // (3)en
    return (
        // <div>
        //     Login
        // </div>
        // (1)st
        <div className="container mx-auto min-h-[80vh] bg-slate-100 flex justify-center items-center">

            <div className="p-4 rounded-xl bg-white">
                <h2 class="font-bold text-3xl text-center mb-6">Login your account</h2>
                
                {/* (2)st from daisyUI: With fieldset and fieldset-legend */}
                {/* <form className="space-y-4"> */}
                {/* (4) */}
                {/* <form className="space-y-4" onSubmit={handleLoginFunc}> */}
                {/* (11) */}
                <form className="space-y-4" onSubmit={handleSubmit(handleLoginFunc)}>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email address</legend>
                        <input 
                        type="email" 
                        className="input"
                        // (6-2)
                        // name="email" 
                        // (13)commit (6-2)
                        // {...register("email")}
                        // (23)
                        {...register("email",{required: true})}
                        placeholder="Enter you email address" />
                        {/* (24) */}
                        {errors.email && <span className="text-blue-800">This field is required</span>}

                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Password</legend>
                        <input 
                        type="password" 
                        className="input"
                        // (7)
                        // name="password" 
                        // (14) commit (7)
                        // {...register("password")}
                        // (16)
                        // {...register("password",{required: true})}
                        // or
                        // (21)
                        {...register("password",{required: "Password field is required"})}

                        // defaultValue="Nabhan@123" {...register("password")}

                        placeholder="Enter your password" />
                        {/* (19) */}
                        {/* {errors.password && <span className="text-red-600">This field is required</span>} */}
                        {/* or */}
                        {/* (20) */}
                        {/* {errors.password && <p>Error</p>} */}
                        {/* (22) */}
                        {errors.password && <p className="text-red-600">{errors.password.message}</p>}
                        
                    </fieldset>

                    <button className="btn w-full bg-slate-800 text-white">Login</button>
                    
                </form>
                <p className="mt-4 text-center">Don't Have An Account? <Link href={"/register"} className="text-red-600">Register</Link></p>

                {/* (2)en */}
            </div>
        </div>
        // (1)en

    );
};

export default LoginPage;

// ---------------------End:47_2-(1) to () --------------------------------
