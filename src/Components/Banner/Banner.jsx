import React from 'react';
import bookImage from '../../assets/book.png'

const Banner = () => {
  return (
    <div className='flex flex-col md:flex-row justify-between items-center bg-gray-200 p-6 md:p-10 rounded-xl'>
      <div className='text-center md:text-left max-w-md p-4 md:mr-6'>
        <h1 className='font-bold text-3xl md:text-4xl'>BOOKS TO FRESHEN UP YOUR BOOKSHELF</h1>
        <button className='btn bg-[#23BE0A] border-none text-white mt-4 md:mt-6 hover:bg-green-600 transition-all'>View The List</button>
      </div>
      <div className="mt-6 md:mt-0 lg:-ml-6">
        <img className='rounded-xl w-full max-w-sm mx-auto' src={bookImage} alt="Books" />
      </div>
    </div>
  );
};

export default Banner;