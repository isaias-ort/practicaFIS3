import { describe, it, expect, beforeEach } from "@jest/globals";
import Book from "../book.js";

describe("Book", () => {
  let myBook;

  beforeEach(() => {
    myBook = new Book("Cuentos de la Selva", "Horacio Quiroga", 350);
  });

  it("return the correct title", () => {
    expect(myBook.getTitle()).toBe("Cuentos de la Selva");
  });

  it("return the correct author", () => {
    expect(myBook.getAuthor()).toBe("Horacio Quiroga");
  });

  it("return the correct number of pages", () => {
    expect(myBook.getPages()).toBe(350);
  });

  it("check title is a string", () => {
    expect(() => (myBook = new Book(451, 1, 350))).toThrow();
  });

  it("check title is not empty", () => {
    expect(() => (myBook = new Book("", "Horacio Quiroga", 350))).toThrow();
  });

  it("check author is a string", () => {
    expect(() => (myBook = new Book("Título", 123, 350))).toThrow();
  });

  it("check page param is a number", () => {
    expect(() => (myBook = new Book("Título", "Autor", "350"))).toThrow();
  });

  it("check pages not < 1", () => {
    expect(() => (myBook = new Book("Título", "Autor", 0))).toThrow();
  });
  it("toString()", () => {
    expect(myBook.toString()).toBe(
      "Título: Cuentos de la Selva Autor: Horacio Quiroga Páginas: 350 Capítulos: N/A",
    );
  });

  it("set and get chapters correctly", () => {
    myBook.setChapters(10);
    expect(myBook.getChapters()).toBe(10);
  });

  it("check chapters is a number", () => {
    expect(() => myBook.setChapters("10")).toThrow();
  });

  it("check chapters minimum value is 1", () => {
    expect(() => myBook.setChapters(0)).toThrow();
  });

  it("check chapters maximum value is 500", () => {
    expect(() => myBook.setChapters(501)).toThrow();
  });

  it("calculate average pages per chapter", () => {
    myBook.setChapters(10);
    expect(myBook.averagePagesPerChapter()).toBe(35);
  });

  it("throw error when calculating average without chapters", () => {
    expect(() => myBook.averagePagesPerChapter()).toThrow();
  });
});
