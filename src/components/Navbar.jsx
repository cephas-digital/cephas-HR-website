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

  const handleOpenDemo = () => {
    setIsDemoOpen(true);
    setIsOpen(false); // close mobile menu if it's open
  };

  const handleGetStarted = () => {
    setIsOpen(false);
    // TODO: add navigation, e.g. navigate("/signup") with useNavigate()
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

          {/* Desktop Buttons */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Button onClick={handleOpenDemo} className="whitespace-nowrap">
              Book a Demo
            </Button>

            <Button
              onClick={handleGetStarted}
              className="cursor-pointer whitespace-nowrap rounded-[8px] bg-[#193FD3] px-5 py-3 text-sm font-medium text-white"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* Mobile Navigation */}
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

              <div className="flex flex-col gap-3">
                <Button
                  onClick={handleOpenDemo}
                  className="w-full whitespace-nowrap rounded-full py-3 text-sm font-medium cursor-pointer"
                >
                  Book a Demo
                </Button>

                <Button
                  onClick={handleGetStarted}
                  className="w-full cursor-pointer whitespace-nowrap rounded-full bg-[#193FD3] py-3 text-sm font-medium text-white"
                >
                  Get Started
                </Button>
              </div>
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