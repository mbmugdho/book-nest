import React, { Suspense, } from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {

  
  // useEffect(() => {
  //   fetch('booksData.json')
  //   .then(res => res.json())
  //   .then(data => {
  //     setALLBooks(data)
  //   } )
  // }, [])

  // const bookPromise = fetch('booksData.json').then(res => res.json());

  return (
    <div>
      <h1 className='font-bold text-4xl text-center mt-10'>BOOKS</h1>
      <Suspense fallback={'Loading...'}>
      
    <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-5 m-5'>
        {
        data.map ((singleBook) => <Book key={singleBook.bookId} singleBook = {singleBook}></Book>)
      }
    </div>

      </Suspense>
    </div>
  );
};

export default Books;