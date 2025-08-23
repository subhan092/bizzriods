import Image from "next/image";
import Link from "next/link";

import MobileMenu from "./mobile-menu";
// import BackgroundAnimation from "./BackgroundAnimation";

export default function Navbar() {
 

  return (
    <header className="relative w-full  ">
      {/* Top Row */}
      <div className="relative  bg-red-600  flex  justify-between  items-center ">
        <div className="flex  w-full  bg-red-600  justify-between items-center px-6 md:px-12">
      
        {/* Logo */}
       <div className="">
       <Link href="/">
          <Image src="/logo.png" className="" alt="Logo" width={100} height={100} />
        </Link>
       </div>

        {/* Desktop Menu */}
        <div className="hidden z-22 text-white md:flex gap-8  items-center">
        <ul className="flex  space-x-8 font-medium">
          <li><Link  href="/" className="font-bold hover:text-yellow-400 transition-all" prefetch>Home</Link></li>
          <li><Link href="/about-us" className=" hover:text-yellow-400 transition-all" prefetch>About</Link></li>
          <li><Link href="/portfolio" className=" hover:text-yellow-400 transition-all" prefetch>Portfolio</Link></li>
          <li><Link href="/contact-us" className=" hover:text-yellow-400 transition-all" prefetch>Contact</Link></li>
        </ul>

        {/* Let's Talk Button - Desktop */}
        <Link
          href="/contact-us"
          className="hidden md:inline-block rounded text-red-600 px-5 py-2 text-sm font-bold bg-[#FFD700] hover:bg-[#ffd900d8] transition"
        >
          Schedule Demo
        </Link>

        </div>
        {/* Hamburger Icon - Mobile */}
        </div>
        <MobileMenu/>
      </div>

      {/* Mobile Menu Overlay */}
     
    
     
    </header>
  );
}
