
const dishes = [
    { id:1, name: "French Special Pasta", price: 13.00, rating: 5, reviews: 120, desc: "Enjoy rich, creamy, authentic French flavors seasoned to your plate.", img: "pasta.png", category: "pasta" },
    {id:2 , name: "French Special Burger", price: 13.00, rating: 5, reviews: 150, desc: "Bite into a juicy, flavorful burger with French twist, loaded with fresh ingredients and secret sauces.", img: "burger.png", category: "burger" },
    { id:3, name: "Italian Breakfast", price: 13.00, rating: 5, reviews: 100, desc: "Start your day with a delicious Italian breakfast, featuring classic flavors and wholesome ingredients.", img: "fast-food.png", category: "fast-foods" },
    {id:4 ,name: "American Burger", price: 13.00, rating: 5, reviews: 140, desc: "Enjoy a juicy, flavorful American burger packed with fresh ingredients and served to perfection.", img: "burger.png", category: "burger" },
    {id:5, name: "Indian Sandwich", price: 13.00, rating: 5, reviews: 110, desc: "Taste the vibrant spices and hearty flavors of a traditional Indian sandwich, made to satisfy every craving.", img: "sandwich.png", category: "sandwich" },
    {id:6, name: "French Special Pasta", price: 13.00, rating: 5, reviews: 130, desc: "Delight in the creamy, rich features of our French special pasta, crafted with authentic ingredients and flavors.", img: "pasta.png", category: "pasta" },
    {id:7, name: "Thali Special", price: 15.00, rating: 4.8, reviews: 90, desc: "A complete Indian meal with a variety of dishes, rice, and breads.", img: "thali.png", category: "thali" },
    {id:8, name: "Fast Food Combo", price: 10.00, rating: 4.5, reviews: 200, desc: "Quick and tasty fast food options including fries and a drink.", img: "fast-food.png", category: "fast-foods" },
    {id:9, name: "Veggie Sandwich", price: 12.00, rating: 4.7, reviews: 85, desc: "Fresh veggies and herbs in a toasted sandwich.", img: "sandwich.png", category: "sandwich" },
    {id:10, name: "Spicy Thali", price: 16.00, rating: 4.9, reviews: 105, desc: "Spicy Indian thali with curries and sides.", img: "thali.png", category: "thali" },
    {id:11, name: "Cheese Pasta", price: 14.00, rating: 4.6, reviews: 95, desc: "Creamy cheese pasta with herbs.", img: "pasta.png", category: "pasta" },
    {id:12, name: "Double Burger", price: 15.00, rating: 4.8, reviews: 160, desc: "Double patty burger with extra cheese.", img: "burger.png", category: "burger" },
];

// CART STATE
var cart=JSON.parse(localStorage.getItem("cart"))||[];

// DOM ELEMENTS
const $cartBadge = document.getElementById('cart-badge');
const $item = document.getElementsByClassName('item')[0];


drow(dishes);

function handleAddToCart(dishe) {

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].dishe.id === dishe.id) {
            cart[i].quantity += 1;
            localStorage.setItem("cart", JSON.stringify(cart));
            displayCount();
            drawUI();
            return;
        }
    }

    cart.push({ dishe: dishe, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCount();
    drawUI();
}

function CreateBoxs(dishe) {

    var $formation = document.createElement('div');
    $formation.className = 'formation';

    var $img = document.createElement('img');
    $img.src = dishe.img;

    var $h3 = document.createElement('h3');
    $h3.textContent = dishe.name;

    var $p = document.createElement('p');
    $p.textContent = dishe.desc;

    $formation.append($img, $h3, $p);

    var $info = document.createElement('div');
    $info.className = 'info';

    var $price = document.createElement('p');
    $price.textContent = dishe.price + "$";

    var $buy = document.createElement('button');
    $buy.className = 'add-to-cart';
    $buy.textContent = "Add to Cart";
    $buy.addEventListener("click", function () {
        handleAddToCart(dishe);
    });

    $info.append($price, $buy);


    var $quantity = document.createElement('div');
    $quantity.className = 'quantity';

    var $minus = document.createElement('button');
    $minus.className = 'minus';
    $minus.textContent = '-';
    $minus.addEventListener("click", function () {
        dec(dishe.id);
    });

    var $num = document.createElement('p');
    $num.className = 'qty-num';
    $num.dataset.id = dishe.id;
    let item = cart.find(el => el.dishe.id === dishe.id);
    $num.textContent = item ? item.quantity : 1;


    var $plus = document.createElement('button');
    $plus.className = 'plus';
    $plus.textContent = '+';
    $plus.addEventListener("click", function () {
        inc(dishe.id);
    });

    $quantity.append($minus, $num, $plus);
    var $content = document.createElement('div');
    $content.className = "item-box";
    $content.append($formation, $info, $quantity);

    return $content;
}

function drow(dishes) {
    for (let i = 0; i < dishes.length; i++) {
        var $dishBox = CreateBoxs(dishes[i]);
        $item.append($dishBox);
    }
    displayCount();
}

function displayCount() {
    $cartBadge.textContent = cart.length;
}



function updateUI(id, quantity) {
    const numElements = document.querySelectorAll(".qty-num");
    numElements.forEach(el => {
        if (+el.dataset.id === id) {
            el.textContent = quantity;
        }
    });
}


function inc(id) {
    let item = cart.find(el => el.dishe.id === id);

    if (item) {
        item.quantity++;
    } else {
        let dish = dishes.find(d => d.id === id);
        item = { dishe: dish, quantity: 1 };
        cart.push(item);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateUI(id, item.quantity);
    
}

function dec(id) {
    let item = cart.find(el => el.dishe.id === id);
    if (!item) return;

    if (item.quantity > 1) {
        item.quantity--;
        updateUI(id, item.quantity);
    } else {
        cart = cart.filter(el => el.dishe.id !== id);
        drawUI();      // mettre à jour l'affichage du panier
        displayCount(); 
        localStorage.setItem("cart", JSON.stringify(cart));
        return;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
}


const buttons = document.querySelectorAll('.items');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

let $default=document.getElementById("default");
$default.addEventListener("click",function(){
    $item.innerHTML="";
    drow(dishes);
});
let $burger=document.getElementById("burger");
$burger.addEventListener("click",function(){
    $item.innerHTML="";
    let filteredDishes=dishes.filter(dish=>dish.category==="burger");
    drow(filteredDishes);
}
);
let $pasta=document.getElementById("pasta");
$pasta.addEventListener("click",function(){
    $item.innerHTML="";
    let filteredDishes=dishes.filter(dish=>dish.category==="pasta");
    drow(filteredDishes);
}
);
let $sandwich=document.getElementById("sandwich");
$sandwich.addEventListener("click",function(){
    $item.innerHTML="";
    let filteredDishes=dishes.filter(dish=>dish.category==="sandwich");
    drow(filteredDishes);
}
);
let $thali=document.getElementById("thali");
$thali.addEventListener("click",function(){
    $item.innerHTML="";
    let filteredDishes=dishes.filter(dish=>dish.category==="thali");
    drow(filteredDishes);
});
let $fastfood=document.getElementById("fast-food");
$fastfood.addEventListener("click",function(){
    $item.innerHTML="";
    let filteredDishes=dishes.filter(dish=>dish.category==="fast-foods");
    drow(filteredDishes);
}
);


const cartIcon = document.getElementById("cart-toggle");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");
const $filter = document.querySelector(".filter");

cartIcon.addEventListener("click", () => {
    $filter.style.display = "block";
});

cartIcon.addEventListener("click", () => {
    cartSidebar.classList.add("active");

});

closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
    $filter.style.display = "none";
});
$filter.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
    $filter.style.display = "none";
});



var $section=document.getElementById("cart-content");
if(cart.length===0){
    $section.innerHTML="<p>Your cart is empty.</p>";
}
else{
    drawUI()
}


function drawUI() {
    $section.innerHTML = ""; 
    for (let i = 0; i < cart.length; i++) {
        $section.innerHTML += `   
        <div class="element">
            <div class="reconizition">
                <img src="${cart[i].dishe.img}" alt="${cart[i].dishe.name}">
                <div class="infoCart">
                    <h2>${cart[i].dishe.name}</h2>
                    <h3>${cart[i].dishe.price}$</h3>
                </div>
            </div>
            <div class="modificationCart">
                <div class="variation">
                    <button onclick="inc(${cart[i].dishe.id})"> + </button>
                    <span class="qty-num" data-id="${cart[i].dishe.id}">${cart[i].quantity}</span>
                    <button onclick="dec(${cart[i].dishe.id})"> - </button>
                </div>
                <button onclick="supp(${cart[i].dishe.id})">Delete</button>            
            </div>
        </div>
        <hr>`;
    }
}

function supp(id) {
    let index = cart.findIndex(el => el.dishe.id === id);
    if (index !== -1) {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        drawUI();
        displayCount();
        
    }
}





// === OPEN / CLOSE CART



