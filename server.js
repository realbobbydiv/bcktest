console.log("Starting server.js...");

const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// 📚 Примерен масив с книги
const books = [
  { isbn: "978-1", title: "Book One", author: "Author A", review: "Great book!" },
  { isbn: "978-2", title: "Book Two", author: "Author B", review: "Very informative." },
  { isbn: "978-3", title: "Book Three", author: "Author C", review: "Fun to read." }
];

// Test route
app.get('/', (req, res) => {
  res.send('Bookstore API is running...');
});

// ✅ Task 1: Get all books
app.get('/books', (req, res) => {
  res.json(books);
});

// ✅ Task 2: Get book by ISBN
app.get('/books/isbn/:isbn', (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});


// ✅ Task 3: Get all books by Author
app.get('/books/author/:author', (req, res) => {
  const authorBooks = books.filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
  if (authorBooks.length > 0) {
    res.json(authorBooks);
  } else {
    res.status(404).json({ message: "No books found for this author" });
  }
});

// ✅ Task 4: Get all books by Title
app.get('/books/title/:title', (req, res) => {
  const titleBooks = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
  if (titleBooks.length > 0) {
    res.json(titleBooks);
  } else {
    res.status(404).json({ message: "No books found with this title" });
  }
});

// ✅ Task 5: Add a new book
app.post('/books', (req, res) => {
  const { isbn, title, author } = req.body;
  if (!isbn || !title || !author) {
    return res.status(400).json({ message: 'Please provide isbn, title, and author' });
  }

  const existingBook = books.find(b => b.isbn === isbn);
  if (existingBook) {
    return res.status(409).json({ message: 'Book with this ISBN already exists' });
  }

  const newBook = { isbn, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

// ✅ Task 6: Delete a book by ISBN
app.delete('/books/:isbn', (req, res) => {
  const { isbn } = req.params;
  const bookIndex = books.findIndex(b => b.isbn === isbn);
  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  const deletedBook = books.splice(bookIndex, 1);
  res.json({ message: 'Book deleted', book: deletedBook[0] });
});

// ✅ Task 7: Update a book by ISBN
app.put('/books/:isbn', (req, res) => {
  const { isbn } = req.params;
  const { title, author } = req.body;

  const book = books.find(b => b.isbn === isbn);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  if (title) book.title = title;
  if (author) book.author = author;

  res.json({ message: 'Book updated', book });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
