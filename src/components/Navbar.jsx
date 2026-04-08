"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Portfolio", id: "portfolio" },
    { name: "Contact", id: "contact" },
  ];

  const handleScroll = (id) => {
    const element = document.getElementById(id);

    if (element) {
      const yOffset = -80;
      const y =
        element.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
    }

    setOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 bg-[#0a0a0f]/70 backdrop-blur-md text-white px-6 md:px-10 py-4 flex justify-between items-center">

      <h1
        onClick={() => handleScroll("home")}
        className="text-xl font-bold cursor-pointer"
      >
        <span className="text-purple-400">Your</span>Company
      </h1>

      {/* Desktop */}
      <ul className="hidden md:flex gap-8">
        {navLinks.map((link) => (
          <li
            key={link.id}
            onClick={() => handleScroll(link.id)}
            className="cursor-pointer hover:text-purple-400 transition"
          >
            {link.name}
          </li>
        ))}
      </ul>

      {/* Mobile button */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-[#0a0a0f] flex flex-col items-center gap-6 py-6 md:hidden">
          {navLinks.map((link) => (
            <p
              key={link.id}
              onClick={() => handleScroll(link.id)}
              className="cursor-pointer hover:text-purple-400"
            >
              {link.name}
            </p>
          ))}
        </div>
      )}
    </nav>
  );
}