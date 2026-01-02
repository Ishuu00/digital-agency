"use client";
import React, { useState } from "react";
import Image from "next/image";
import asset from "@/assets/assets";
import Link from "next/link";
import { easeOut, motion } from "motion/react";

const Navbar = () => {
  const [theme, setTheme] = useState("dark");
  const [sidebar, setSidebar] = useState(false);
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: easeOut }}
        className="flex sticky top-0 z-10 justify-between items-center py-4 px-3 sm:px-5 md:px-10 m-auto backdrop-blur-2xl "
      >
        <Image src={asset.logo} alt="logo" />
        <div className=" space-x-4 hidden  sm:block text-sm tracking-wide text-gray-700">
          <Link href="/">Home</Link>
          <Link href="/">Services</Link>
          <Link href="/">Our Work</Link>
          <Link href="/">Contact Us</Link>
        </div>
        <div className="flex gap-3 ">
          <Image
            src={theme === "dark" ? asset.moon_icon : asset.sun_icon}
            alt="logo"
            className="border-gray-500 border-2 scale-90 p-1 box-content rounded-full "
          />
          <Image
            src={asset.menu_icon}
            alt="logo"
            onClick={() => {
              setSidebar(true);
              console.log(sidebar);
            }}
            className="sm:hidden"
          />
          <div className="bg-blue-700 text-white hidden sm:block  rounded-2xl px-4 py-1 ">
            Connect
            <Image src={asset.arrow_icon} alt="arrow" className="inline ml-1" />
          </div>
        </div>
      </motion.div>

      {/* Sidebar */}
      <div
        className={`h-dvh w-60 sm:hidden bg-blue-900 z-10  space-y-2 fixed top-0 right-0 m-auto flex flex-col gap-2.5 py-40 px-5 text-white transform transition-transform duration-300 ease-in-out ${
          sidebar ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <Image
          src={asset.close_icon}
          alt="close icon"
          className="absolute top-6 right-3"
          onClick={() => {
            setSidebar(false);
            console.log(sidebar);
          }}
        />

        <Link href="/">Home</Link>
        <Link href="/">Services</Link>
        <Link href="/">Our Work</Link>
        <Link href="/">Contact Us</Link>
      </div>
    </>
  );
};

export default Navbar;
