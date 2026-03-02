"use client";
import { useState } from "react";
import Image from "next/image";
import { X, Menu } from "lucide-react"; // for icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#ffffff]">
      <nav className="w-full p-6 md:px-20 md:py-12 ">
        <div className="flex justify-between items-center text-[#474747] font-semibold">
          {/* Logo + Title */}
          <div className="flex space-x-2 items-center">
            <Image src="/logo.png" alt="logo" width={34} height={30} />
            <h1 className="font-sans ">THOMAS NORTHMAN</h1>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden  md:flex justify-between cursor-pointer text-[#666566] font-sans space-x-6">
            <li>About</li>
            <li>Disputes</li>
            <li>International</li>
            <li>Rates & fees</li>
            <li>Contact</li>
          </ul>

          {/* Right Section */}
         
            <button className="bg-[#000000] hidden md:block text-[#cbcbcb] py-2 px-4 font-sans rounded-full">
            Consultation
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden  text-[#5c5b52] font-bold"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={28} />
            </button>
          </div>
       
      </nav>

      {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 flex">
          <div className="w-64 bg-[#fef9ed] shadow-xl p-6 space-y-6 relative">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-[#5c5b52]"
              onClick={() => setIsOpen(false)}
            >
              <X size={28} />
            </button>

            {/* Sidebar Links */}
            <ul className="flex flex-col text-lg space-y-4 mt-12 text-[#817e73]">
              <li>About</li>
            <li>Disputes</li>
            <li>International</li>
            <li>Rates & fees</li>
            <li>Contact</li>
               <button className="bg-[#000000] block md:hidden text-[#cbcbcb] py-2 px-4 font-sans rounded-full">
            Consultation
            </button>
            </ul>
          </div>

          {/* Click outside closes sidebar */}
          <div className="flex-1" onClick={() => setIsOpen(false)}></div>
        </div>
      )}
    </header>
  );
}
