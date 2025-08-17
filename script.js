const input = document.getElementById("inputBox")
const buttons = document.querySelectorAll("button")


let string = "";
const arr = Array.from(buttons);
arr.forEach(button => {
  button.addEventListener("click", (e) => {
    if(e.target.innerHTML == "="){
      string = eval(string);
      input.value = string;
    }
else if(e.target.innerHTML == "AC"){
  string = "";
  input.value = string

}

else if(e.target.innerHTML == "DEL") {
  string = string.substring(0, string.length-1)
  input.value = string
} 

else{

    string += e.target.innerHTML
    input.value = string;
}
  })
});



// extra mindless things - I want to practice the DOM here.

// const body = document.querySelector("body");
// const header = document.createElement("header");
// const h1 = document.createElement("h1");

// h1.textContent = "Calculator ~ Made By Sumit";

// // Append the h1 element to the header
// header.appendChild(h1);

// // Add the CSS class to the header element, not the h1
// header.classList.add("calculator-heading");

// // Append the header to the body
// body.prepend(header);


// ==============================================================
// I failed to create desired element with using JS thru DOM.
// ==============================================================
