import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-red-600 text-white py-6">
      <div className="w-full   px-6 md:px-12">
        <div className="w-full text-center md:text-left grid justify-items-center md:justify-items-center   grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div className="">
            <Link href="/">
              <Image
                src="/logo.png"
                className="mx-auto md:mx-0"
                alt="Logo"
                width={100}
                height={100}
              />
            </Link>
            <p className="text-sm ">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quibusdam mollitia sapiente dolorem eaque commodi, minus, vitae doloribus culpa quaerat expedita quos neque nemo odit a repellendus unde soluta laborum consequatur.</p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold text-yellow-500 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-yellow-500 hover:font-medium cursor-pointer transition-all">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-yellow-500 hover:font-medium cursor-pointer transition-all">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-yellow-500 hover:font-medium cursor-pointer transition-all">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-500 hover:font-medium cursor-pointer transition-all">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold   text-yellow-500 mb-4">Services</h3>
            <ul className="space-y-2">
              <li>Web Development</li>
              <li>UI/UX Design</li>
              <li>Branding</li>
              <li>SEO Optimization</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3 text-yellow-500">Contact Us</h2>
            <ul className="space-y-2">
              <li className="flex items-center text-md text-gray-300">
                <FaMapMarkerAlt className="text-[#FFD700] mr-2" />
                123 Main Street, Lahore, Pakistan
              </li>
              <li className="flex items-center text-md text-gray-300">
                <FaPhoneAlt className="text-[#FFD700] mr-2" />
                +92 300 1234567
              </li>
              <li className="flex items-center text-md text-gray-300">
                <FaEnvelope className="text-[#FFD700] mr-2" />
                support@company.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white mt-6 pt-6 text-center text-sm">
          © Bizzroids. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
