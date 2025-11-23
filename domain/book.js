class Book {
  #title;
  #author;
  #pages;
  #chapters;

  constructor(title, author, pages) {
    this.setTitle(title);
    this.setAuthor(author);
    this.setPages(pages);
  }

  getTitle() {
    return this.#title;
  }

  getAuthor() {
    return this.#author;
  }

  getPages() {
    return this.#pages;
  }

  getChapters() {
    return this.#chapters;
  }

  setTitle(title) {
    if (typeof title !== "string") {
      throw new Error();
    }
    title = title.trim();
    if (title.length === 0) {
      throw new Error("El libro debe tener título");
    }
    this.#title = title;
  }

  setAuthor(author) {
    if (typeof author !== "string") {
      throw new Error();
    }
    author = author.trim();
    if (author.length === 0) {
      author = "Anónimo";
    }
    this.#author = author;
  }

  setPages(pages) {
    if (typeof pages !== "number" || isNaN(pages)) {
      throw new Error("El libro debe tener al menos una página");
    }
    if (pages < 1) {
      throw new Error("El libro debe tener al menos una página");
    }
    pages = Math.trunc(pages);
    this.#pages = pages;
  }

  setChapters(chapters) {
    if (typeof chapters !== "number" || isNaN(chapters)) {
      throw new Error("El número de capítulos debe ser un número");
    }
    if (chapters < 1 || chapters > 500) {
      throw new Error("El número de capítulos debe estar entre 1 y 500");
    }
    chapters = Math.trunc(chapters);
    this.#chapters = chapters;
  }

  averagePagesPerChapter() {
    if (!this.#chapters) {
      throw new Error("El libro no tiene capítulos definidos");
    }
    return this.#pages / this.#chapters;
  }

  toString() {
    return `Título: ${this.#title} Autor: ${this.#author} Páginas: ${this.#pages} Capítulos: ${this.#chapters || "N/A"}`;
  }
}

export default Book;
