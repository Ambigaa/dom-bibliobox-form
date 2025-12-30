let form = document.querySelector("form");
let nameEl = document.getElementById("visitorName");
let genreEl = document.getElementById("genre");
let bookNameEl=document.getElementById("bookName");
let quantityEl = document.getElementById("quantity");

let nameErrorEl=document.getElementById("nameError");
let genreErrorEl=document.getElementById("genreError");
let quantityErrorEl=document.getElementById("quantityError");
let bookNameErrorEl=document.getElementById("bookNameError");

let outputEl=document.getElementById("output");
let opNameEl=document.getElementById("opName");
let opGenreEl=document.getElementById("opGenre");
let opBookNameEl=document.getElementById("opBookName");
let opQuantityEl=document.getElementById("opQuantity");


form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("js vali running");

    nameErrorEl.textContent = "";
    genreErrorEl.textContent = "";
    bookNameErrorEl.textContent="";
    quantityErrorEl.textContent = "";

    let valid = true;
    
    let name = nameEl.value.trim();
    let namePattern= /^[A-Za-z][A-Za-z\s]*$/;
    let genre = genreEl.value;
    let bookName=bookNameEl.value;
    let quantity=Number(quantityEl.value);
    

    if(name==="") {
      nameErrorEl.textContent="Name is required";
      valid=false;
    }
    else if(!namePattern.test(name)){
      nameErrorEl.textContent="Name should only contain alphabets";
      valid=false;
    }
    
    if(genre==="") {
      genreErrorEl.textContent="Please select a genre";
      valid=false;
    }

    if(bookName==="") {
      bookNameErrorEl.textContent="Book Name is required";
      valid=false;
    }

    if(quantityEl.value ==="") {
      quantityErrorEl.textContent="Quantity is required";
      valid=false;
    }
    else if(quantity < 1 || quantity > 10) {
      quantityErrorEl.textContent="You can order only 1 to 10 books";
      valid=false;
    }
    

    if(valid) {
      opNameEl.textContent=name;
      opGenreEl.textContent=genre;
      opBookNameEl.textContent=bookName;
      opQuantityEl.textContent=quantityEl.value;
      outputEl.style.display="block";
    }

});
