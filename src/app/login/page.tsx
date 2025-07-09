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

// const PageLogin = () => {
//   return (
//     <div className={`nc-PageLogin`} data-nc-id="PageLogin">
//       <div className="container mb-24 lg:mb-32">
//         <h2 className="my-20 flex items-center text-3xl leading-[115%] md:text-5xl md:leading-[115%] font-semibold text-neutral-900 dark:text-neutral-100 justify-center">
//           Login
//         </h2>
//         <div className="max-w-md mx-auto space-y-6">
//           <div className="grid gap-3">
//             {loginSocials.map((item, index) => (
//               <a
//                 key={index}
//                 href={item.href}
//                 className="flex w-full rounded-lg bg-primary-50 dark:bg-neutral-800 px-4 py-3 transform transition-transform sm:px-6 hover:translate-y-[-2px]"
//               >
//                 <Image
//                   className="flex-shrink-0"
//                   src={item.icon}
//                   alt={item.name}
//                   sizes="40px"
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
//                 <Link href="/forgot-pass" className="text-sm text-green-600">
//                   Forgot password?
//                 </Link>
//               </span>
//               <Input type="password" className="mt-1" />
//             </label>
//             <ButtonPrimary type="submit">Continue</ButtonPrimary>
//           </form>

//           {/* ==== */}
//           <span className="block text-center text-neutral-700 dark:text-neutral-300">
//             New user? {` `}
//             <Link className="text-green-600" href="/signup">
//               Create an account
//             </Link>
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PageLogin;


// "use client";

// import React from "react";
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

// const PageLogin = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-neutral-900 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="w-full max-w-md space-y-8 bg-white dark:bg-neutral-800 rounded-xl shadow-md p-8">
//         <div className="text-center">
//           <h2 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 sm:text-4xl">
//             Welcome Back 👋
//           </h2>
//           <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
//             Sign in to your account
//           </p>
//         </div>

//         <div className="grid gap-3">
//           {loginSocials.map((item, index) => (
//             <a
//               key={index}
//               href={item.href}
//               className="flex items-center gap-3 w-full rounded-md border border-neutral-200 dark:border-neutral-700 px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition"
//             >
//               <Image
//                 src={item.icon}
//                 alt={item.name}
//                 width={24}
//                 height={24}
//                 className="flex-shrink-0"
//               />
//               <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
//                 {item.name}
//               </span>
//             </a>
//           ))}
//         </div>

//         {/* Divider */}
//         <div className="flex items-center my-4">
//           <div className="flex-grow border-t border-neutral-200 dark:border-neutral-700"></div>
//           <span className="mx-3 text-sm text-neutral-500 dark:text-neutral-400">OR</span>
//           <div className="flex-grow border-t border-neutral-200 dark:border-neutral-700"></div>
//         </div>

//         {/* Login Form */}
//         <form className="space-y-5" action="#" method="post">
//           <div>
//             <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200">
//               Email address
//             </label>
//             <Input
//               type="email"
//               placeholder="example@example.com"
//               className="mt-1"
//               required
//             />
//           </div>

//           <div>
//             <div className="flex justify-between items-center">
//               <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200">
//                 Password
//               </label>
//               <Link href="/forgot-pass" className="text-sm text-green-600 hover:underline">
//                 Forgot password?
//               </Link>
//             </div>
//             <Input type="password" className="mt-1" required />
//           </div>

//           <ButtonPrimary type="submit" className="w-full">
//             Continue
//           </ButtonPrimary>
//         </form>

//         {/* Footer */}
//         <p className="text-center text-sm text-neutral-700 dark:text-neutral-300">
//           New user?{" "}
//           <Link href="/signup" className="text-green-600 hover:underline font-medium">
//             Create an account
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default PageLogin;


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

const PageLogin = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-white dark:from-neutral-900 dark:to-neutral-800 px-4">
      <div className="w-full max-w-md space-y-6 bg-white dark:bg-neutral-900 shadow-lg rounded-xl p-8 md:p-10">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">Welcome Back 👋</h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Sign in to your account to continue
          </p>
        </div>

        {/* Login Form */}
        <form className="space-y-5" method="post">
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200">
              Email address
            </label>
            <Input
              type="email"
              placeholder="you@example.com"
              className="mt-1"
              required
            />
          </div>
          <div>
            <div className="flex justify-between items-center">
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-200">
                Password
              </label>
              <Link href="/forgot-pass" className="text-sm text-green-600 hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input type="password" className="mt-1" required />
          </div>
          <ButtonPrimary type="submit" className="w-full">
            Continue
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
          New here?{" "}
          <Link href="/signup" className="text-green-600 hover:underline font-medium">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default PageLogin;


