import React from "react";
import { FaCartArrowDown } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = ({ cart }) => {
  return (
    <>
      <header className="text-gray-600 body-font">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <Link
            to={"/"}
            className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0"
          >
            <FaCartArrowDown className="text-4xl text-blue-600" />
            <span className="ml-3 text-xl">Shop_Now</span>
          </Link>
          <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
            <Link to={"/"} className="mr-5 font-medium hover:text-gray-900">
              Home
            </Link>
            <Link to={"/cart"} className="mr-5 font-medium hover:text-gray-900">
              Cart <strong>({cart.length})</strong>
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Navbar;
