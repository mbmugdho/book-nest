import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {

  const links = <>
   <div className='flex flex-col lg:flex-row gap-2 lg:gap-6'>
     <Link to='/'><li className='text-[#23BE0A] font-bold'>Home</li></Link>
    <Link to='/listedBooks'><li className='font-semibold' >Listed Books</li></Link>
    <Link to='/pages-to-read'><li className='font-semibold'>Pages to Read</li></Link>
   </div>
  </>;


  return (
    <div className="bg-white">
      <div className="navbar">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <a className="font-bold text-xl">BOOK NEST</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end gap-2">
    <a className="btn bg-[#23BE0A] border-none text-white">Sign In</a>
    <a className="btn bg-[#59C6D2] border-none text-white">Sign Up</a>
  </div>
</div>
    </div>
  );
};

export default Navbar;