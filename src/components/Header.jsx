import React from "react";

function Header() {
  return (
    <header className="bg-blue-200 py-6 flex justify-center items-center gap-4 shadow">
      
      <img
         src="https://i.pinimg.com/736x/13/d9/7d/13d97d540be78ef119a9e357b76816a1.jpg"
         alt="Profile"
         className="w-32 h-32 rounded-full border-4 border-white-400"
      />

      <div>
        <h1 className="text-3xl font-bold">Chakrika Gondrala</h1>
        <p className="text-sm">B.Tech Student | Aspiring Developer</p>
      </div>

    </header>
  );
}

export default Header;