const getStoredBooks = () => {
  const storedBooksSTR = localStorage.getItem('book-nest-read-list');
  if (storedBooksSTR) {
    return JSON.parse(storedBooksSTR);
  } else {
    return [];
  }
};

const addToStoreDB = (id) => {
  const storedBookData = getStoredBooks();

  if (storedBookData.includes(id)) {
    console.log('Book already added');
  } else {
    storedBookData.push(id);
    localStorage.setItem('book-nest-read-list', JSON.stringify(storedBookData));
    
  }
};

export { addToStoreDB, getStoredBooks };

