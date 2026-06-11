import React from "react";

function Navbar() {
  return (
    <nav className="bg-blue-900 text-white flex justify-center gap-6 py-3 sticky top-0 z-10 shadow-md">
      {["about","skills","education","projects","certificates","contact"].map((item) => (
        <a
          key={item}
          href={`#${item}`}
          className="font-semibold transition duration-300 hover:text-blue-300 hover:underline"
        >
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </a>
      ))}
    </nav>
  );
}

export default Navbar;