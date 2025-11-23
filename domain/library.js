import Book from "./book.js";

class Library {
  #name;
  #inventory = [];

  constructor(name) {
    this.setName(name);
  }

  setName(name) {
    if (typeof name !== "string") {
      throw new Error();
    }
    name = name.trim();
    if (name.length === 0) {
      throw new Error();
    }
    this.#name = name;
  }

  getName() {
    return this.#name;
  }

  addBook(title, author, pages) {
    const newBook = new Book(title, author, pages);
    this.#inventory.push(newBook);
  }

  getInventory() {
    return this.#inventory;
  }

  totalBooks() {
    return this.#inventory.length;
  }

  averageChaptersPerBook() {
    if (this.#inventory.length === 0) {
      return 0;
    }
    const totalChapters = this.#inventory.reduce((sum, book) => {
      const chapters = book.getChapters();
      return sum + (chapters || 0);
    }, 0);
    return totalChapters / this.#inventory.length;
  }
}

export default Library;
