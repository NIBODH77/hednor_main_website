// import React, { FC } from "react";
// import facebookSvg from "@/images/Facebook.svg";
// import twitterSvg from "@/images/Twitter.svg";
// import googleSvg from "@/images/Google.svg";
// import Input from "@/shared/Input/Input";
// import ButtonPrimary from "@/shared/Button/ButtonPrimary";
// import Image from "next/image";
// import Link from "next/link";

// const loginSocials = [
//   {
//     name: "Continue with Facebook",
//     href: "#",
//     icon: facebookSvg,
//   },
//   {
//     name: "Continue with Twitter",
//     href: "#",
//     icon: twitterSvg,
//   },
//   {
//     name: "Continue with Google",
//     href: "#",
//     icon: googleSvg,
//   },
// ];

// const PageSignUp = () => {
//   return (
//     <div className={`nc-PageSignUp `} data-nc-id="PageSignUp">
//       <div className="container mb-24 lg:mb-32">
//         <h2 className="my-20 flex items-center text-3xl leading-[115%] md:text-5xl md:leading-[115%] font-semibold text-neutral-900 dark:text-neutral-100 justify-center">
//           Signup
//         </h2>
//         <div className="max-w-md mx-auto space-y-6 ">
//           <div className="grid gap-3">
//             {loginSocials.map((item, index) => (
//               <a
//                 key={index}
//                 href={item.href}
//                 className=" flex w-full rounded-lg bg-primary-50 dark:bg-neutral-800 px-4 py-3 transform transition-transform sm:px-6 hover:translate-y-[-2px]"
//               >
//                 <Image
//                   sizes="40px"
//                   className="flex-shrink-0"
//                   src={item.icon}
//                   alt={item.name}
//                 />
//                 <h3 className="flex-grow text-center text-sm font-medium text-neutral-700 dark:text-neutral-300 sm:text-sm">
//                   {item.name}
//                 </h3>
//               </a>
//             ))}
//           </div>
//           {/* OR */}
//           <div className="relative text-center">
//             <span className="relative z-10 inline-block px-4 font-medium text-sm bg-white dark:text-neutral-400 dark:bg-neutral-900">
//               OR
//             </span>
//             <div className="absolute left-0 w-full top-1/2 transform -translate-y-1/2 border border-neutral-100 dark:border-neutral-800"></div>
//           </div>
//           {/* FORM */}
//           <form className="grid grid-cols-1 gap-6" action="#" method="post">
//             <label className="block">
//               <span className="text-neutral-800 dark:text-neutral-200">
//                 Email address
//               </span>
//               <Input
//                 type="email"
//                 placeholder="example@example.com"
//                 className="mt-1"
//               />
//             </label>
//             <label className="block">
//               <span className="flex justify-between items-center text-neutral-800 dark:text-neutral-200">
//                 Password
//               </span>
//               <Input type="password" className="mt-1" />
//             </label>
//             <ButtonPrimary type="submit">Continue</ButtonPrimary>
//           </form>

//           {/* ==== */}
//           <span className="block text-center text-neutral-700 dark:text-neutral-300">
//             Already have an account? {` `}
//             <Link className="text-green-600" href="/login">
//               Sign in
//             </Link>
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PageSignUp;



"use client";

import React from "react";
import facebookSvg from "@/images/Facebook.svg";
import twitterSvg from "@/images/Twitter.svg";
import googleSvg from "@/images/Google.svg";
import Input from "@/shared/Input/Input";
import ButtonPrimary from "@/shared/Button/ButtonPrimary";
import Image from "next/image";
import Link from "next/link";

const loginSocials = [
  {
    name: "Continue with Google",
    href: "#",
    icon: googleSvg,
  },
  {
    name: "Continue with Facebook",
    href: "#",
    icon: facebookSvg,
  },
  {
    name: "Continue with Twitter",
    href: "#",
    icon: twitterSvg,
  },
];

const PageSignUp = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-neutral-900 px-4 py-12">
      <div className="w-full max-w-md space-y-6 bg-white dark:bg-neutral-800 rounded-xl shadow-lg p-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
            Join the community and get started!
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
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-1">
              Password
            </label>
            <Input
              type="password"
              placeholder="••••••••"
              className="mt-1"
              required
            />
          </div>
          <ButtonPrimary type="submit" className="w-full">
            Sign Up
          </ButtonPrimary>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-4">
          <div className="flex-grow border-t border-neutral-200 dark:border-neutral-700" />
          <span className="text-sm text-neutral-400">OR</span>
          <div className="flex-grow border-t border-neutral-200 dark:border-neutral-700" />
        </div>

        {/* Social Logins */}
        <div className="space-y-3">
          {loginSocials.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="flex items-center gap-3 w-full border border-neutral-300 dark:border-neutral-700 rounded-md px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition"
            >
              <Image
                src={item.icon}
                alt={item.name}
                width={24}
                height={24}
                className="flex-shrink-0"
              />
              <span className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                {item.name}
              </span>
            </a>
          ))}
        </div>

        {/* Footer Link */}
        <p className="text-center text-sm text-neutral-600 dark:text-neutral-300">
          Already have an account?{" "}
          <Link href="/login" className="text-green-600 hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default PageSignUp;
