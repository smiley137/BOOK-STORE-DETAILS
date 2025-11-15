const express = require("express");
const path = require("path");
const fs = require("fs");
const bodyParser = require("body-parser");


const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");


app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));


// Read books
function getBooks() {
try {
const data = fs.readFileSync(DATA_FILE, "utf-8");
return JSON.parse(data);
} catch {
return [];
}
}


// Save books
function saveBooks(books) {
fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2));
}


// API — get all books
app.get("/api/books", (req, res) => {
res.json(getBooks());
});


// API — add book
app.post("/api/books", (req, res) => {
const { title, author, price } = req.body;


if (!title || !author || !price)
return res.status(400).json({ error: "Please fill all fields" });


const books = getBooks();
const newBook = { id: Date.now(), title, author, price };


books.push(newBook);
saveBooks(books);


res.json(newBook);
});


// API — delete book
app.delete("/api/books/:id", (req, res) => {
const id = Number(req.params.id);
let books = getBooks();


books = books.filter((b) => b.id !== id);
saveBooks(books);


res.json({ success: true });
});


app.get("/add", (req, res) => {
res.sendFile(path.join(__dirname, "public", "add.html"));
});


app.listen(PORT, () => console.log(`📘 Book Store running → http://localhost:${PORT}`));