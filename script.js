const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

searchInput.addEventListener("keyup", () => {

let value = searchInput.value.toLowerCase();

cards.forEach(card => {

let title =
card.querySelector("h3").textContent.toLowerCase();

card.style.display =
title.includes(value)
? "block"
: "none";

});

});

document
.querySelectorAll(".filter-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

let filter = btn.dataset.filter;

cards.forEach(card=>{

if(
filter==="all" ||
card.dataset.category===filter
){
card.style.display="block";
}
else{
card.style.display="none";
}

});

});

});

const darkBtn =
document.getElementById("darkBtn");

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

document
.querySelectorAll(".heart")
.forEach(heart=>{

heart.addEventListener("click",()=>{

heart.classList.toggle("fa-regular");
heart.classList.toggle("fa-solid");

if(heart.classList.contains("fa-solid")){
heart.style.color="red";
}else{
heart.style.color="";
}

});

});
document.querySelectorAll(".cart-btn").forEach(btn=>{

    btn.addEventListener("click",()=>{

        alert("🛒 Item added to cart!");

    });

});

document.querySelectorAll(".buy-btn").forEach(btn=>{

    btn.addEventListener("click",()=>{

        alert("🎉 Order placed successfully!");

    });

});