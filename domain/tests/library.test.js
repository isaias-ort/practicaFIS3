import { describe, it, expect, beforeEach } from "@jest/globals";
import Library from "../library.js";
import Book from "../book.js";

describe("Library", () => {
  let myLibrary;

  beforeEach(() => {
    myLibrary = new Library("Biblioteca");
  });

  it("add a book to the library", () => {
    myLibrary.addBook("Cuentos de la Selva", "Horacio Quiroga", 120);
    const aBook = myLibrary.getInventory()[myLibrary.getInventory().length - 1];
    expect(aBook).toBeInstanceOf(Book);
    expect(aBook.getTitle()).toBe("Cuentos de la Selva");
  });

  it("return the total number of books", () => {
    myLibrary.addBook("Cuentos de la Selva", "Horacio Quiroga", 120);
    myLibrary.addBook("El Hombre que Calculaba", "Malba Tahan", 286);
    expect(myLibrary.totalBooks()).toBe(2);
  });

  it("set the name of the library", () => {
    myLibrary.setName("Montevideo");
    expect(myLibrary.getName()).toBe("Montevideo");
  });

  it("throw an error when setting an invalid name", () => {
    expect(() => myLibrary.setName(123)).toThrow();
  });

  it("throw an error when setting an empty name", () => {
    expect(() => myLibrary.setName("")).toThrow();
  });

  it("calculate average chapters per book", () => {
    myLibrary.addBook("Cuentos de la Selva", "Horacio Quiroga", 120);
    myLibrary.addBook("El Hombre que Calculaba", "Malba Tahan", 286);
    const books = myLibrary.getInventory();
    books[0].setChapters(10);
    books[1].setChapters(20);
    expect(myLibrary.averageChaptersPerBook()).toBe(15);
  });

  it("return 0 when calculating average chapters for empty library", () => {
    expect(myLibrary.averageChaptersPerBook()).toBe(0);
  });
});
