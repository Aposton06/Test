import { 
  findBookByTitle, 
  findBooksByAuthor, 
  addToBookmarks, 
  removeFromBookmarks,
  getBookmarks 
} from './library.js';

describe('Библиотека функций', () => {
  beforeEach(() => {
    while (getBookmarks().length > 0) {
      removeFromBookmarks(getBookmarks()[0].id);
    }
  });

  test('находит книгу по названию', () => {
    const book = findBookByTitle('война');
    expect(book).toBeDefined();
    expect(book.title).toBe('Война и мир');
    expect(book.author).toBe('Лев Толстой');
  });

  test('находит книги по автору', () => {
    const books = findBooksByAuthor('толстой');
    expect(books).toHaveLength(1);
    expect(books[0].title).toBe('Война и мир');
    expect(books[0].year).toBe(1869);
  });

  test('добавляет книгу в закладки', () => {
    const added = addToBookmarks(1);
    expect(added).toBe(true);
    expect(getBookmarks()).toHaveLength(1);
    expect(getBookmarks()[0].title).toBe('Война и мир');
  });

  test('удаляет книгу из закладок', () => {
    addToBookmarks(1);
    addToBookmarks(2);
    expect(getBookmarks()).toHaveLength(2);

    const removed = removeFromBookmarks(1);
    expect(removed).toBe(true);
    expect(getBookmarks()).toHaveLength(1);
    expect(getBookmarks()[0].id).toBe(2);
  });
});