import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ListedBooks from '../Pages/ListedBooks/ListedBooks';



const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch('booksData.json'),
        path: '/',  
        Component: Home
      },
      {
        path: '/listedBooks',
        loader: () => fetch('booksData.json').then(res => res.json()),
        Component: ListedBooks
      },
      {
        path: '/bookDetails/:id',
        loader: () => fetch('booksData.json').then(res => res.json()),
        Component: BookDetails
      },
    ]
  },
]);

export default router;