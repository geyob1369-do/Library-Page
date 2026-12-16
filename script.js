const form = document.querySelector(".my-form");
const output = document.querySelector(".card-container")


class Book {
    constructor(title,author,pages,haveRead) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.haveRead = haveRead;
        
    }
}


form.addEventListener('submit', (event)=>{
    event.preventDefault()// prevent the browser from refershing the page
    
    const values = {//we use object, because objects are compatible for sending to much data at once.
        title:document.getElementById('book-title').value,
        author:document.getElementById('author-name').value,
        pages:Number(document.getElementById('page-number').value),// we convert the page value to number because the form gives us a string value .. e.g, it changes "123" string into 123 integer value.
        haveRead:document.getElementById('have-read').value === 'true'// returns true if the option value is also true.
    }
  
    addBookToAnArray(values)
    renderBooks()
    
    form.reset() // reset the form right after submitting
    })

const myLibrary = [];// for storing book object
 
function addBookToAnArray (values) {// the argument passing is streamlined by using objects
   
    myLibrary.push(new Book(values.title,values.author,values.pages,values.haveRead))
}   
 
function renderBooks() {

    output.innerHTML = '';

    myLibrary.forEach(book =>{
        const bookElement = document.createElement("div")
        const bookBesideTitle = document.createElement("div")
        const bookTitle = document.createElement("h2")
        const bookAuthor = document.createElement("div")
        const bookPageNum = document.createElement("div")
        const bookHaveRead = document.createElement("div")
        const readBtn = document.createElement('button')//changes the value of book.haveRead
        const deleteCardBtn = document.createElement('button')
       
        
        bookTitle.textContent = `${book.title}`
        bookAuthor.textContent = `Name of Author - ${book.author}`
        bookPageNum.textContent = `Number of Pages - ${book.pages}` 
        bookHaveRead.textContent = ` is it read: ${book.haveRead ? 'yes':"no"}`
        deleteCardBtn.textContent = 'delete Book'

    readBtn.addEventListener('click',()=>{
       book.haveRead = !book.haveRead;
       renderBooks()
    })
        deleteCardBtn.addEventListener("click",()=>{
            const index = myLibrary.indexOf(book);
            if (index !== -1) {
                myLibrary.splice(index, 1);
            }
            renderBooks();
        })
        readBtn.textContent='is it read'
        readBtn.classList.add('readBtn')
        
        bookBesideTitle.appendChild(bookAuthor)
        bookBesideTitle.appendChild(bookPageNum)
        bookBesideTitle.appendChild(bookHaveRead)
        bookBesideTitle.appendChild(readBtn)
        bookBesideTitle.appendChild(deleteCardBtn)
        bookElement.appendChild(bookTitle)
        bookElement.appendChild(bookBesideTitle)

        bookBesideTitle.classList.add("box_card_info")
        bookElement.classList.add('box_card')
        
        output.appendChild(bookElement)
    })
    
}

