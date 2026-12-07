
document.addEventListener("DOMContentLoaded", function(){

// CART

let count = 0;

let cartBtns = document.querySelectorAll(".cart-btn");

cartBtns.forEach(btn => {

btn.addEventListener("click", function(e){

e.preventDefault();

count++;

document.getElementById("cart-count").innerText = count;

});

});


// HEART

let hearts = document.querySelectorAll(".fa-heart");

hearts.forEach(heart => {

heart.addEventListener("click", function(e){

e.preventDefault();

heart.classList.toggle("active");

});

});

// DARK MODE

document.getElementById("dark-btn").addEventListener("click", function(){

document.body.classList.toggle("dark-mode");

});

// SEARCH

document.getElementById("search-box").addEventListener("keyup", function(){

let value = this.value.toLowerCase();

let products = document.querySelectorAll(".products .box");

products.forEach(product => {

let title = product.querySelector("h3").innerText.toLowerCase();

if(title.includes(value)){

product.style.display = "block";

}else{

product.style.display = "none";

}

});

});

});

