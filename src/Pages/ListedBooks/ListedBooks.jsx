import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBooks } from '../../Utilities/addToDB';
import Book from '../Book/Book';

const ListedBooks = () => {
  const [readList, setReadList] = useState([]);
  const [sort, setSort] = useState('') ;
  const data = useLoaderData();

  useEffect(() => {
    if (data?.length) {
      const storedBookData = getStoredBooks();
      const convertedStoredBooks = storedBookData.map(id => parseInt(id));
      const myReadList = data.filter(book =>
        convertedStoredBooks.includes(book.bookId)
      );
      setReadList(myReadList);
    }
  }, [data]);

  const handleSort = (sortType) => {
    setSort(sortType);
    if (sortType === "pages") {
      const sortedByPages = [...readList].sort((a, b) => a.totalPages - b.totalPages);
      setReadList(sortedByPages);
    }
    if (sortType === "ratings") {
      const sortedByRatings = [...readList].sort((a, b) => b.rating - a.rating);
      setReadList(sortedByRatings);
    }
    console.log(sortType);
  }

  return (
    <div>
        <details className="dropdown">
            <summary className="btn m-1">Sort By {sort ? sort: ""}</summary>
              <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
              <li><a onClick={() => handleSort("pages")}>Pages</a></li>
              <li><a onClick={() => handleSort("ratings")}>Ratings</a></li>
              </ul>
        </details>
    <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          <h2>Books you have read ({readList.length})</h2>
          {readList.length === 0 ? (
            <p>No books added yet</p>
          ) : (
            readList.map(b => <Book key={b.bookId} singleBook={b} />)
          )}
        </TabPanel>

        <TabPanel>
          <h2>Books you want to read</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;
