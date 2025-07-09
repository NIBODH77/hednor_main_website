// import React from "react";
// import Input from "@/shared/Input/Input";
// import ButtonPrimary from "@/shared/Button/ButtonPrimary";
// import Link from "next/link";

// const PageForgotPass = ({}) => {
//   return (
//     <div className="container mb-24 lg:mb-32">
//       <header className="text-center max-w-2xl mx-auto - mb-14 sm:mb-16 lg:mb-20">
//         <h2 className="mt-20 flex items-center text-3xl leading-[115%] md:text-5xl md:leading-[115%] font-semibold text-neutral-900 dark:text-neutral-100 justify-center">
//           Forgot password
//         </h2>
//         <span className="block text-sm mt-4 text-neutral-700 sm:text-base dark:text-neutral-200">
//           Welcome to our Community
//         </span>
//       </header>

//       <div className="max-w-md mx-auto space-y-6">
//         {/* FORM */}
//         <form className="grid grid-cols-1 gap-6" action="#" method="post">
//           <label className="block">
//             <span className="text-neutral-800 dark:text-neutral-200">
//               Email address
//             </span>
//             <Input
//               type="email"
//               placeholder="example@example.com"
//               className="mt-1"
//             />
//           </label>
//           <ButtonPrimary type="submit">Continue</ButtonPrimary>
//         </form>

//         {/* ==== */}
//         <span className="block text-center text-neutral-700 dark:text-neutral-300">
//           Go back for {` `}
//           <Link href="/login" className="text-green-600">
//             Sign in
//           </Link>
//           {` / `}
//           <Link href="/signup" className="text-green-600">
//             Sign up
//           </Link>
//         </span>
//       </div>
//     </div>
//   );
// };

// export default PageForgotPass;


"use client";

import React from "react";
import Input from "@/shared/Input/Input";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import Link from "next/link";

const PageForgotPass = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-neutral-900 px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-neutral-800 rounded-xl shadow-md p-8 space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Forgot your password?
          </h2>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Enter the email you used to register. We'll send a reset link.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-5" method="post">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-1">
              Email address
            </label>
            <Input
              type="email"
              placeholder="example@example.com"
              className="mt-1"
              required
            />
          </div>
          <ButtonPrimary type="submit" className="w-full">
            Send Reset Link
          </ButtonPrimary>
        </form>

        {/* Footer Links */}
        <div className="text-center text-sm text-neutral-600 dark:text-neutral-300">
          Remember your password?{" "}
          <Link href="/login" className="text-green-600 hover:underline font-medium">
            Sign in
          </Link>{" "}
          or{" "}
          <Link href="/signup" className="text-green-600 hover:underline font-medium">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PageForgotPass;

