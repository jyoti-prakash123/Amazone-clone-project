const cartItemsContainer = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart(){

    cartItemsContainer.innerHTML = "";

    let total = 0;

    if(cart.length === 0){

        cartItemsContainer.innerHTML = `
            <h2>Your Cart Is Empty 🛒</h2>
        `;

        totalPriceEl.innerText = "₹0";
        return;
    }

    cart.forEach((item,index)=>{

        if(!item.quantity){
            item.quantity = 1;
        }

        const price =
        parseInt(item.price.replace("₹",""));

        total += price * item.quantity;

        cartItemsContainer.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" width="150">

            <div class="cart-details">

                <h2>${item.name}</h2>

                <h3>${item.price}</h3>

                <div class="quantity-box">

                    <button onclick="decreaseQty(${index})">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQty(${index})">
                        +
                    </button>

                </div>

                <br>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>

        </div>

        <hr>
        `;
    });

    totalPriceEl.innerText = `₹${total}`;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

function increaseQty(index){

    cart[index].quantity++;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

function decreaseQty(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }
    else{

        cart.splice(index,1);

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}

window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.removeItem = removeItem;

displayCart();

document.getElementById("checkoutBtn")
.addEventListener("click",()=>{

    if(cart.length === 0){

          alert("🛒 Your cart is empty! Please add products first.");
        return;
    }

    window.location.href = "checkout.html";

});