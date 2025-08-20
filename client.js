const axios = require('axios');
const BASE_URL = "http://localhost:3000";

// ✅ Task 10: Get all books (async/await)
async function getAllBooks() {
  try {
    const res = await axios.get(`${BASE_URL}/books`);
    console.log("Task 10 - All Books:", res.data);
  } catch (err) {
    console.error("Task 10 Error:", err.message);
  }
}

// ✅ Task 11: Search by ISBN (Promises)
function getBookByISBN(isbn) {
  axios.get(`${BASE_URL}/books/isbn/${isbn}`)
    .then(res => {
      console.log("Task 11 - Book by ISBN:", res.data);
    })
    .catch(err => {
      console.error("Task 11 Error:", err.message);
    });
}

// ✅ Task 12: Search by Author (async/await)
async function getBooksByAuthor(author) {
  try {
    const res = await axios.get(`${BASE_URL}/books/author/${author}`);
    console.log("Task 12 - Books by Author:", res.data);
  } catch (err) {
    console.error("Task 12 Error:", err.message);
  }
}

// ✅ Task 13: Search by Title (async/await)
async function getBooksByTitle(title) {
  try {
    const res = await axios.get(`${BASE_URL}/books/title/${title}`);
    console.log("Task 13 - Books by Title:", res.data);
  } catch (err) {
    console.error("Task 13 Error:", err.message);
  }
}

// Run tasks
getAllBooks();
getBookByISBN("978-1");
getBooksByAuthor("Author A");
getBooksByTitle("Book");
