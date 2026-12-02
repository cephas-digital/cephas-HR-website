import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import Logo from "../assets/anochr.jpg";
import Wrapper from "./Wrapper";
import Button from "./Button";
import BookDemoModal from "./BookDemoModal";

const navItems = [
  { label: "Product", path: "/product", hasDropdown: true },
  { label: "Solution", path: "/solution", hasDropdown: true },
  { label: "Pricing", path: "/pricing" },
  { label: "About Us", path: "/about" },
];

const LOGIN_URL = "https://people.cephassuite.com/#/login";
const SIGNUP_URL = "https://people.cephassuite.com/#/sign-up";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-1 whitespace-nowrap text-sm font-medium ${
      isActive ? "text-[#173FD7]" : "text-[#111111]"
    } hover:text-[#173FD7]`;

  const mobileNavLinkClass = ({ isActive }) =>
    `flex items-center justify-between text-sm font-medium ${
      isActive ? "text-[#173FD7]" : "text-[#111111]"
    }`;

  // Opens an external website in a new tab
  const openExternal = (url) => {
    setIsOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Opens the Book a Demo popup and closes the mobile menu
  const handleOpenDemo = () => {
    setIsDemoOpen(true);
    setIsOpen(false);
  };

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-gray-100 bg-white">
      <Wrapper>
        <div className="flex h-[78px] items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex shrink-0 items-center">
            <img
              src={Logo}
              alt="CepahsHR"
              className="h-10 w-auto object-contain"
            />
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-10">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={navLinkClass}>
                {item.label}

                {item.hasDropdown && (
                  <ChevronDown size={14} strokeWidth={1.8} />
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop Buttons: Login + Get started (unchanged) */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Button
              onClick={() => openExternal(LOGIN_URL)}
              className="whitespace-nowrap transition-colors hover:text-[#173FD7]"
            >
              Login
            </Button>

            <Button
              onClick={() => openExternal(SIGNUP_URL)}
              className="cursor-pointer whitespace-nowrap rounded-[8px] bg-[#193FD3] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#193FD3]/85"
            >
              Get started
            </Button>
          </div>

          {/* Mobile: hamburger only */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* Mobile Navigation: links + Book a Demo */}
        {isOpen && (
          <div className="border-t border-gray-100 bg-white py-5 lg:hidden">
            <div className="flex flex-col gap-5">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={mobileNavLinkClass}
                >
                  {item.label}

                  {item.hasDropdown && <ChevronDown size={15} />}
                </NavLink>
              ))}

              <Button
  onClick={handleOpenDemo}
  className="w-full cursor-pointer whitespace-nowrap rounded-full bg-[#193FD3] py-3 text-sm font-medium text-white transition-colors hover:bg-[#1535b8]"
       >
  Book a Demo
         </Button>
            </div>
          </div>
        )}
      </Wrapper>

      {/* Book a Demo modal */}
      <BookDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </nav>
  );
};

export default Navbar;