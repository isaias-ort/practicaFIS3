import Library from "./domain/library.js";

const libraryName = document.getElementById("library-name");
const inpTotalBooks = document.getElementById("inp-total-books");
const inpAvgChapters = document.getElementById("inp-avg-chapters");
const btnAdd = document.getElementById("btn-add");
const inpTitle = document.getElementById("inp-title");
const inpAuthor = document.getElementById("inp-author");
const inpPages = document.getElementById("inp-pages");
const inpChapters = document.getElementById("inp-chapters");

const myLibrary = new Library("Papiros");
libraryName.innerHTML = myLibrary.getName();

function updateTotalBooks() {
  inpTotalBooks.value = myLibrary.totalBooks();
  const avgChapters = myLibrary.averageChaptersPerBook();
  inpAvgChapters.value = avgChapters > 0 ? avgChapters.toFixed(2) : "0";
}

function updateInventory() {
  const emptyBookList = document.getElementById("empty-book-list");
  const bookListContainer = document.getElementById("book-list-container");
  const bookList = document.getElementById("book-list");

  emptyBookList.classList.add("d-none");
  bookListContainer.classList.remove("d-none");

  const addedBook =
    myLibrary.getInventory()[myLibrary.getInventory().length - 1];
  
  let cardCol = document.createElement("div");
  cardCol.classList.add("col-md-4");
  
  let card = document.createElement("div");
  card.classList.add("card");
  
  let cardBody = document.createElement("div");
  cardBody.classList.add("card-body");
  
  let cardTitle = document.createElement("h5");
  cardTitle.classList.add("card-title");
  cardTitle.innerText = addedBook.getTitle();
  
  let cardText = document.createElement("p");
  cardText.classList.add("card-text");
  cardText.innerHTML = `
    <strong>Autor:</strong> ${addedBook.getAuthor()}<br>
    <strong>Capítulos:</strong> ${addedBook.getChapters() || "N/A"}<br>
    <strong>Páginas:</strong> ${addedBook.getPages()}
  `;
  
  cardBody.appendChild(cardTitle);
  cardBody.appendChild(cardText);
  card.appendChild(cardBody);
  cardCol.appendChild(card);
  bookList.appendChild(cardCol);
}

btnAdd.addEventListener("click", () => {
  const bookErrorContainer = document.getElementById("add-book-error");
  const bookError = document.getElementById("add-book-error-msg");
  try {
    myLibrary.addBook(
      inpTitle.value,
      inpAuthor.value,
      parseInt(inpPages.value),
    );
    
    // Si se ingresó el número de capítulos, agregarlo al libro
    if (inpChapters.value) {
      const addedBook = myLibrary.getInventory()[myLibrary.getInventory().length - 1];
      addedBook.setChapters(parseInt(inpChapters.value));
    }
    
    clearInputs();
    bookErrorContainer.classList.add("d-none");
    updateInventory();
    updateTotalBooks();
  } catch (error) {
    bookErrorContainer.classList.remove("d-none");
    bookError.innerText = error;
  }
});

function clearInputs() {
  inpTitle.value = "";
  inpAuthor.value = "";
  inpPages.value = "";
  inpChapters.value = "";
}

updateTotalBooks();
