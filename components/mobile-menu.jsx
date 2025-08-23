"use client";
import Link from "next/link";
import React from "react";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const mobilemenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="">
      <button
        className="md:hidden text-yellow-400 text-2xl mr-6 cursor-pointer focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <HiX /> : <HiMenu />}
      </button>
      <div
        className={`absolute left-0 w-full bg-red-600 z-30 text-white transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center space-y-6 py-6 font-medium ">
          <li>
            <Link
              href="/"
              className="hover:text-yellow-400 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/about-us"
              className="hover:text-yellow-400 transition-all"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/portfolio"
              className="hover:text-yellow-400 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Portfolio
            </Link>
          </li>
          <li>
            <Link
              href="/contact-us"
              className="hover:bg-[#ffd900d5] py-2 rounded px-5 text-red-600 bg-[#FFD700] transition-all "
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </li>
          <li>
            {/* <Link
      href="/contact-us"
      onClick={()=>setIsOpen(false)}
      className="  md:inline-block rounded text-red-600 px-5 py-2 text-sm font-bold bg-[#FFD700] hover:bg-[#ffd900d8] transition"
    >
      Schedule Demo
    </Link> */}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default mobilemenu;
