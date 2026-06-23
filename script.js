function filter(cat){
const items = document.querySelectorAll('.product');

items.forEach(p=>{
p.style.display = (cat==="all" || p.dataset.cat===cat) ? "block":"none";
});
}

function openModal(title,nick,img,desc,price){

document.getElementById("modal").style.display="flex";

document.getElementById("mTitle").innerText = title;
document.getElementById("mNick").innerText = "(" + nick + ")";
document.getElementById("mImg").src = img;
document.getElementById("mDesc").innerText = desc;
document.getElementById("mPrice").innerText = "Precio: $" + price;

}

function closeModal(){
document.getElementById("modal").style.display="none";
}