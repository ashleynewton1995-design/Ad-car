let cart = [];

function addToCart(name, price, color, image){

  let existing = cart.find(item => item.name === name);

  if(existing){
    existing.qty += 1;
  }else{
    cart.push({
  name,
  price,
  color,
  image,
  qty: 1
});
  }

  updateCart();
}

function increase(index){
  cart[index].qty++;
  updateCart();
}

function decrease(index){

  if(cart[index].qty > 1){
    cart[index].qty--;
  }else{
    cart.splice(index,1);
  }

  updateCart();
}

function updateCart(){

  const cartItems = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item,index)=>{

    let itemTotal = item.price * item.qty;
    total += itemTotal;

    const li = document.createElement("li");
document.getElementById("cart-count").textContent = cart.length;
    li.innerHTML =
      item.name +
      " x" + item.qty +
      " - ₦" + itemTotal +
      " <button onclick='increase(" + index + ")'>➕</button>" +
      " <button onclick='decrease(" + index + ")'>➖</button>";

    cartItems.appendChild(li);

  });

  totalEl.textContent = total;
let message = "Hello, I want to order:%0A%0A";

cart.forEach(item => {
  message +=
    "- " + item.name +
    " x" + item.qty +
    " = ₦" + (item.price * item.qty) +
    "%0A";
});

message += "%0ATotal: ₦" + total;

document.getElementById("checkout").href =
  "https://wa.me/2348138816583?text=" +
  encodeURIComponent(message);
  if(cart.length === 0){
    cartItems.innerHTML = "<li>No items yet</li>";
  }
}