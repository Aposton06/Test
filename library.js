const books = [
  { id: 1, title: "Война и мир", author: "Лев Толстой", year: 1869 },
  { id: 2, title: "Преступление и наказание", author: "Фёдор Достоевский", year: 1866 },
  { id: 3, title: "Мастер и Маргарита", author: "Михаил Булгаков", year: 1967 },
  { id: 4, title: "Евгений Онегин", author: "Александр Пушкин", year: 1833 }
];

let bookmarks = [];

export function findBookByTitle(title) {
  return books.find(book => book.title.toLowerCase().includes(title.toLowerCase()));
}

export function findBooksByAuthor(authorName) {
  return books.filter(book => book.author.toLowerCase().includes(authorName.toLowerCase()));
}

export function addToBookmarks(bookId) {
  const book = books.find(b => b.id === bookId);
  if (book && !bookmarks.find(b => b.id === bookId)) {
    bookmarks.push(book);
    return true;
  }
  return false;
}

export function removeFromBookmarks(bookId) {
  const index = bookmarks.findIndex(b => b.id === bookId);
  if (index !== -1) {
    bookmarks.splice(index, 1);
    return true;
  }
  return false;
}

export function getBookmarks() {
  return [...bookmarks];
}