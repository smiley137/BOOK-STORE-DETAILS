async function loadBooks() {
const res = await fetch('/api/books');
const books = await res.json();

const box = document.getElementById('books');
box.innerHTML = '';

books.forEach(b => {
const div = document.createElement('div');
div.className = 'book';

div.innerHTML = `
<div>
<h3>${b.title}</h3>
<p>Author: ${b.author}</p>
<p>Price: ₹${b.price}</p>
</div>
<button class="delete" onclick="deleteBook(${b.id})">Delete</button>
`;

box.appendChild(div);
});
}

async function deleteBook(id) {
await fetch(`/api/books/${id}`, { method: 'DELETE' });
loadBooks();
}

window.onload = loadBooks;