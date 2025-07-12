/* Modal */
const modal = document.getElementById('addBookModal');
const span = document.getElementsByClassName('close')[0];
const bookForm = document.getElementById('bookForm');

bookForm.addEventListener('submit', function (e) {
  e.preventDefault(); // prevent page reload

  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  const pages = parseInt(document.getElementById('pages').value);
  const read = document.getElementById('read').checked;

  const newBook = new Book(title, author, pages, read);
  addBookToLibrary(newBook);
  createBookDiv(newBook); 

  bookForm.reset(); 
  modal.style.display = 'none';
});

let addBookModalButton = document.getElementById('addBookModalButton');
addBookModalButton.onclick = function() {
    modal.style.display = 'flex';
}

span.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

//


const myLibrary = [];

function addBookToLibrary(book) {
    myLibrary.push(book);
};

function createBookDiv(book) {
  const container = document.createElement('div');
  container.classList.add('bookCard');

  container.innerHTML = `
    <div class='libraryBook'>
      <button class="deleteBook">x</button>
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>${book.pages} pages</p>
      <p>Read?</p>
      
<label class="switch">
  <input type="checkbox" ${book.read ? 'checked' : ''}>
  <span class="slider round"></span>
</label>
    </div>
  `;

  // Append the container to the DOM
  document.getElementById('libraryContainer').appendChild(container);

  // Add event listener to delete button
  const deleteBtn = container.querySelector('.deleteBook');
  deleteBtn.addEventListener('click', function () {
    container.remove();
    const index = myLibrary.findIndex(b => b.id === book.id);
  if (index !== -1) {
    myLibrary.splice(index, 1);
  }
  });
}


/* Create book */
function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error ("Use new to call constructor")
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = self.crypto.randomUUID();
}

    Book.prototype.bookCheck = function() {
       
        console.log(`${this.title} by ${this.author}, Pages ${this.pages}, Read? ${this.read}, ID: ${this.id}`);
    }

/* Books */
    const Dune = new Book ('Dune', 'Frank Herbert', 412, true);
    const Hobbit = new Book ('The Hobbit', 'J.R.R. Tolkein', 320, true);
    const fightClub = new Book ('Fight Club', 'Chuck Palahniuk', 224, false);
    

    addBookToLibrary(Dune);
    addBookToLibrary(Hobbit);
    addBookToLibrary(fightClub);

    myLibrary.forEach(book => {
    createBookDiv(book);
    book.bookCheck();
});

//
    
