import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="flex justify-between items-center py-3 px-6 bg-(--c1)">
        <h2 className="font-medium text-xl text-white ">Chitra Lahari</h2>
        <div className="flex gap-4 text-amber-50">
          <Link className="px-3 py-2 text-(--c3) bg-(--c4) rounded-lg border-none active:scale-95 font-medium text-sm" to="/">Search</Link>
          <Link className="px-3 py-2 text-(--c3) bg-(--c4) rounded-lg border-none active:scale-95 font-medium text-sm" to="/collection">Collection</Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
