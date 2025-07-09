// "use client";

// import React, { createRef, FC, useState } from "react";
// import Logo from "@/shared/Logo/Logo";
// import MenuBar from "@/shared/MenuBar/MenuBar";
// import AvatarDropdown from "./AvatarDropdown";
// import Navigation from "@/shared/Navigation/Navigation";
// import CartDropdown from "./CartDropdown";
// import { XMarkIcon } from "@heroicons/react/24/outline";
// import { useRouter } from "next/navigation";

// export interface MainNav2LoggedProps { }

// const MainNav2Logged: FC<MainNav2LoggedProps> = () => {
//   const inputRef = createRef<HTMLInputElement>();
//   const router = useRouter();

//   const renderMagnifyingGlassIcon = () => {
//     return (
//       <svg
//         width={22}
//         height={22}
//         viewBox="0 0 24 24"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg">
//         <path
//           d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
//           stroke="currentColor"
//           strokeWidth="1.5"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//         <path
//           d="M22 22L20 20"
//           stroke="currentColor"
//           strokeWidth="1.5"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />
//       </svg>
//     );
//   };

//   const renderSearchForm = () => {
//     return (
//       <form
//         className="flex-1 py-3 text-slate-900 dark:text-slate-100"
//         onSubmit={(e) => {
//           e.preventDefault();
//           router.push("/search");
//           inputRef.current?.blur();
//         }}>
//         <div className="bg-slate-50 dark:bg-slate-800 flex items-center space-x-1.5 px-5 h-full rounded-lg border">
//           {renderMagnifyingGlassIcon()}
//           <input
//             ref={inputRef}
//             type="text"
//             placeholder="Search for products, brands and more"
//             className="border-none bg-transparent focus:outline-none focus:ring-0 w-full text-base"
//             autoFocus
//           />
//         </div>
//         <input type="submit" hidden value="" />
//       </form>
//     );
//   };

//   const renderContent = () => {
//     return (
//       <div className="h-[4.5rem] flex justify-between">
//         <div className="flex items-center lg:hidden flex-1">
//           <MenuBar />
//         </div>

//         <div className="lg:flex-1 flex items-center">
//           <Logo className="flex-shrink-0" />
//         </div>

//         <div className="flex-[2] hidden lg:flex justify-center mx-4">
//           {renderSearchForm()}
//         </div>
//         <div className="hidden sm:flex items-center justify-end text-slate-700 dark:text-slate-10 gap-x-4 ml-20">
//           <div>
//             <h1 className="font-medium">Become a Seller</h1>
//           </div>

//           <div className=" flex items-center justify-center h-12 px-3 gap-x-2 rounded-xl bg-slate-100">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 24 24"
//               fill="currentColor"
//               className="size-6">
//               <path d="M9.375 3a1.875 1.875 0 0 0 0 3.75h1.875v4.5H3.375A1.875 1.875 0 0 1 1.5 9.375v-.75c0-1.036.84-1.875 1.875-1.875h3.193A3.375 3.375 0 0 1 12 2.753a3.375 3.375 0 0 1 5.432 3.997h3.943c1.035 0 1.875.84 1.875 1.875v.75c0 1.036-.84 1.875-1.875 1.875H12.75v-4.5h1.875a1.875 1.875 0 1 0-1.875-1.875V6.75h-1.5V4.875C11.25 3.839 10.41 3 9.375 3ZM11.25 12.75H3v6.75a2.25 2.25 0 0 0 2.25 2.25h6v-9ZM12.75 12.75v9h6.75a2.25 2.25 0 0 0 2.25-2.25v-6.75h-9Z" />
//             </svg>
//             <h1 className="font-semibold">Refer</h1>
//           </div>
//         </div>
//         <div className="flex justfy-center items-center mx-4">
//           <div className="flex-1 flex gap-x-1 items-center   justify-end text-slate-700 dark:text-slate-100">

//             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-user-icon lucide-circle-user"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3" /><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" /></svg>
//             <a href='/login' className=""> Sign In </a>
//           </div>
//           <div className="flex-1 flex gap-x-1 items-center px-2  justify-end text-slate-700 dark:text-slate-100">
//             <AvatarDropdown />
//             <CartDropdown />
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="nc-MainNav2Logged relative z-10 bg-white dark:bg-neutral-900 border-b border-slate-100 dark:border-slate-700">
//       <div className="container ">{renderContent()}</div>
//       <div className="hidden sm:flex">
//         <Navigation />
//       </div>
//     </div>
//   );
// };

// export default MainNav2Logged;


"use client";

import React, { createRef, FC } from "react";
import Logo from "@/shared/Logo/Logo";
import MenuBar from "@/shared/MenuBar/MenuBar";
import AvatarDropdown from "./AvatarDropdown";
import Navigation from "@/shared/Navigation/Navigation";
import CartDropdown from "./CartDropdown";
import { useRouter } from "next/navigation";

const MainNav2Logged: FC = () => {
  const inputRef = createRef<HTMLInputElement>();
  const router = useRouter();

  const renderSearchForm = () => {
    return (
      <form
        className="flex-1 max-w-md w-full"
        onSubmit={(e) => {
          e.preventDefault();
          router.push("/search");
          inputRef.current?.blur();
        }}
      >
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-4 py-2 border dark:border-slate-700">
          <svg
            width={20}
            height={20}
            viewBox="0 0 24 24"
            fill="none"
            className="text-slate-500 dark:text-slate-400"
          >
            <path
              d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22 22L20 20"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for products, brands and more"
            className="ml-3 bg-transparent border-none w-full text-base text-slate-800 dark:text-white focus:outline-none"
          />
        </div>
      </form>
    );
  };

  return (
    <header className="nc-MainNav2Logged sticky top-0 z-50 bg-white dark:bg-neutral-900 border-b border-slate-100 dark:border-slate-700">
      <div className="container flex items-center justify-between h-16 md:h-20 gap-4">
        {/* Left section */}
        <div className="flex items-center flex-shrink-0 lg:hidden">
          <MenuBar />
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <Logo />
        </div>

        {/* Search bar for lg+ screens */}
        <div className="hidden lg:flex flex-1 justify-center">{renderSearchForm()}</div>

        {/* Right section */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Optional "Become a Seller" */}
          <div className="hidden md:block text-sm font-medium text-slate-700 dark:text-white">
            Become a Seller
          </div>

          {/* Refer Button */}
          <div className="hidden sm:flex items-center px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg gap-2">
            <svg
              className="w-5 h-5 text-slate-700 dark:text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9.375 3a1.875 1.875 0 0 0 0 3.75h1.875v4.5H3.375A1.875 1.875 0 0 1 1.5 9.375v-.75c0-1.036.84-1.875 1.875-1.875h3.193A3.375 3.375 0 0 1 12 2.753a3.375 3.375 0 0 1 5.432 3.997h3.943c1.035 0 1.875.84 1.875 1.875v.75c0 1.036-.84 1.875-1.875 1.875H12.75v-4.5h1.875a1.875 1.875 0 1 0-1.875-1.875V6.75h-1.5V4.875C11.25 3.839 10.41 3 9.375 3Z" />
              <path d="M11.25 12.75H3v6.75a2.25 2.25 0 0 0 2.25 2.25h6v-9ZM12.75 12.75v9h6.75a2.25 2.25 0 0 0 2.25-2.25v-6.75h-9Z" />
            </svg>
            <span className="text-sm font-medium text-slate-800 dark:text-white">Refer</span>
          </div>

          {/* Sign In */}
          <a
            href="/login"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-white"
          >
            <svg
              width={20}
              height={20}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="text-slate-600 dark:text-white"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="10" r="3" />
              <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
            </svg>
            Sign In
          </a>

          {/* Avatar + Cart */}
          <div className="flex items-center gap-2">
            {/* <AvatarDropdown /> */}
            <CartDropdown />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="hidden md:flex">
        <Navigation />
      </div>

      {/* Search bar on small screens (optional) */}
      <div className="block lg:hidden px-4 py-2 border-t border-slate-100 dark:border-slate-800">
        {renderSearchForm()}
      </div>
    </header>
  );
};

export default MainNav2Logged;

