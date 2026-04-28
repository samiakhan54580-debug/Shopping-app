// PRODUCTS
const products = [
  {id:1,name:"Matte Lipstick",price:339,category:"lipstick",img:"https://images-static.nykaa.com/media/catalog/product/c/4/c436f25INSIG00000411_M.jpg"},
  {id:2,name:"Liquid Lipstick",price:399,category:"lipstick",img:"https://www.lakmesalon.in/cdn/shop/files/29592_H-8901030979699.jpg?v=1730976182"},
  {id:3,name:"Gloss Lipstick",price:459,category:"lipstick",img:"https://5.imimg.com/data5/UC/QY/GLADMIN-47778549/dior-lip-glow-500x500.png"},
  {id:4,name:"Velvet Lipstick",price:379,category:"lipstick",img:"https://m.media-amazon.com/images/I/31ZoYCG0MJL._SY300_SX300_QL70_FMwebp_.jpg"},
  {id:5,name:"Lip Crayon",price:199,category:"lipstick",img:"https://loveearth.in/cdn/shop/files/LE272.jpg?v=1776771783&width=1200s"},

  {id:6,name:"Fit Me Foundation",price:1299,category:"foundation",img:"https://m.media-amazon.com/images/I/41OUDlgEgnL._SL1080_.jpg"},
  {id:7,name:"Glow Foundation",price:1849,category:"foundation",img:"https://images-static.nykaa.com/media/catalog/product/4/4/44d08bd3348901642729_1.jpg"},
  {id:8,name:"Matte Foundation",price:1329,category:"foundation",img:"https://images-static.nykaa.com/media/catalog/product/3/3/332d176NYKAC00000167_1.jpg"},
  {id:9,name:"Dewy Base",price:2359,category:"foundation",img:"https://images-static.nykaa.com/media/catalog/product/7/a/7a08940LOREA00000663_1.jpg?tr=w-344,h-344,cm-pad_resize"},
  {id:10,name:"HD Foundation",price:1299,category:"foundation",img:"https://images-static.nykaa.com/media/catalog/product/9/2/929ce918906121647037_1.jpg"},

  {id:11,name:"Pixi Blush",price:1299,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/4/2/4262d51PIXIX00000463_1.jpg"},
  {id:12,name:"Compact Powder",price:1449,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/5/6/56bf68aKAYBE00001566_1.jpg"},
  {id:13,name:"Highlighter",price:899,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/8/c/8c6c2f8INSIG00000129_001.jpg"},
  {id:14,name:"Mascara",price:789,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/0/0/00bbb89MAYBE00000375_1.jpg"},
  {id:15,name:"Eyeliner",price:349,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/4/4/443f4bf8904325004038x_1.jpg"},

  // duplicates to make ~30
  {id:16,name:"Lip Plumper",price:739,category:"lipstick",img:"https://images-static.nykaa.com/media/catalog/product/a/9/a9e9d6aNYKAC00003439_1.jpg"},
  {id:17,name:"Satin Lipstick",price:499,category:"lipstick",img:"https://images-static.nykaa.com/media/catalog/product/5/4/54bfcec3600524105198_1.jpg"},
  {id:18,name:"Primer",price:379,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/a/3/a398c60MAYBE00000026-newadd_1.jpg"},
  {id:19,name:"Contour Kit",price:399,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/1/9/19b50528906090492249_01.jpg"},
  {id:20,name:"Beauty Blender",price:149,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/3/9/39d8fa6MARSX00001390_1.jpg"},

  {id:21,name:"Lip Liner Pencil",price:239,category:"lipstick",img:"https://images-static.nykaa.com/media/catalog/product/b/b/bb07c88MARSX00000854-280824New1.jpg"},
  {id:22,name:"Illuminating Foundation",price:1249,category:"foundation",img:"https://images-static.nykaa.com/media/catalog/product/d/8/d885e0b8904329007837_1.jpg"},
  {id:23,name:"Complete Makeup Kit",price:4449,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/7/0/70d811cSUGAR00000558_1a.jpg"},
  {id:24,name:"Brush Set",price:689,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/1/2/129f2cd1528915645253_1.jpg"},
  {id:25,name:"Strobe Cream",price:499,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/8/d/8d07f53FACES00000523_1.jpg"},
  {id:26,name:"Makeup Fixer",price:649,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/a/9/a9d71d96902395979449_1.jpg"},
  {id:27,name:"Blush Coral",price:2199,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/1/a/1aee1f28809652588773_1.jpg"},
  {id:28,name:"Kajal",price:279,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/9/6/9600920LAKME00000332_1.jpg"},
  {id:29,name:"Eyeshadow Paltette",price:2239,category:"makeup:",img:"https://images-static.nykaa.com/media/catalog/product/7/d/7dee5aeDAIAA00000726-an_1.jpg"},
  {id:30,name:"Lash Fixer",price:1159,category:"makeup",img:"https://images-static.nykaa.com/media/catalog/product/5/d/5d28b9b8904450500931-1.jpg"}
];
let cart = {};
let favourites = [];
// DISPLAY
function displayProducts(list){
  const container=document.getElementById("productList");
  container.innerHTML="";
  list.forEach(p=>{
    container.innerHTML+=`
    <div class="card">
      <img src="${p.img}" onclick="openModal(${p.id})">
      <h3>${p.name}</h3>
      <p class="price">₹${p.price}</p>
      <div class="buttons">
        <button class="add" onclick="addToCart(${p.id})">Add</button>
        <button class="fav" onclick="toggleFav(${p.id})">❤️</button>
      </div>
    </div>`;
  });
}

// CART
function addToCart(id){
  if(cart[id]){
    cart[id] += 1;
  } else {
    cart[id] = 1;
  }

  updateCounts();
  showToast("Added to Cart 🛍️");
}
// FAV
function toggleFav(id){
  const product = products.find(p => p.id == id);

  const index = favourites.findIndex(x => x.id == id);

  if(index !== -1){
    favourites.splice(index,1);
    showToast("Removed ❌");
  } else {
    favourites.push(product);
    showToast("Added ❤️");
  }

  updateCounts();
}

// COUNTS
function updateCounts(){
  let count = 0;

  Object.values(cart).forEach(q => count += q);

  document.getElementById("cartCount").innerText = count;
  document.getElementById("favCount").innerText = favourites.length;
}
// NAVIGATION (SPA)
function goCart(){
  document.getElementById("homePage").style.display="none";
  document.getElementById("favPage").style.display="none";
  document.getElementById("cartPage").style.display="block";
  loadCart();
}

function goFav(){
  document.getElementById("homePage").style.display="none";
  document.getElementById("cartPage").style.display="none";
  document.getElementById("favPage").style.display="block";
  loadFav();
}

function goHome(){
  document.getElementById("homePage").style.display="block";
  document.getElementById("cartPage").style.display="none";
  document.getElementById("favPage").style.display="none";
}

// LOAD PAGES
function loadCart(){
  const list = document.getElementById("cartItems");
  list.innerHTML = "";

  let total = 0;

  Object.keys(cart).forEach(id => {
    const p = products.find(x => x.id == id);
    const qty = cart[id];

    if(!p) return;

    total += p.price * qty;

    const li = document.createElement("li");
    li.className = "cart-item";

    li.innerHTML = `
      <img src="${p.img}" class="cart-img">

      <div class="cart-details">
        <p>${p.name}</p>
        <p>₹${p.price} x ${qty}</p>

        <div class="qty">
          <button onclick="decreaseQty(${id})">-</button>
          <span>${qty}</span>
          <button onclick="increaseQty(${id})">+</button>
        </div>
      </div>
    `;

    list.appendChild(li);
  });

  document.getElementById("totalPrice").innerText = "₹" + total;
}
 function loadFav(){
  const list = document.getElementById("favItems");
  list.innerHTML = "";

  favourites.forEach((p, i) => {
    list.innerHTML += `
      <li class="cart-item">
        <img src="${p.img}" class="cart-img"
             onerror="this.src='https://via.placeholder.com/60'">

        <div class="cart-details">
          <p>${p.name}</p>
          <p>₹${p.price}</p>
        </div>

        <button class="remove" onclick="removeFav(${i})">X</button>
      </li>
    `;
  });
}
function removeCart(i){
  cart.splice(i,1);
  updateCounts();
  loadCart();
}

function removeFav(i){
  favourites.splice(i,1);
  updateCounts();
  loadFav();
}

// MODAL
function openModal(id){
  const p=products.find(x=>x.id===id);
  document.getElementById("modalImg").src=p.img;
  document.getElementById("modalName").innerText=p.name;
  document.getElementById("modalPrice").innerText="₹"+p.price;
  document.getElementById("productModal").style.display="block";
}

function closeModal(){
  document.getElementById("productModal").style.display="none";
}

// TOAST
function showToast(message, type="success"){
  const toast = document.getElementById("toast");
  const msg = document.getElementById("toastMsg");
  const icon = document.getElementById("toastIcon");

  msg.innerText = message;

  // Set icon + type
  toast.className = "toast show " + type;

  if(type === "success") icon.innerText = "🛒";
  if(type === "fav") icon.innerText = "❤️";
  if(type === "error") icon.innerText = "❌";

  // Hide after delay
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
// FILTER
function filterProducts(cat){
  if(cat==="all") displayProducts(products);
  else displayProducts(products.filter(p=>p.category===cat));
}

// SEARCH
document.getElementById("search").addEventListener("input",function(){
  const val=this.value.toLowerCase();
  displayProducts(products.filter(p=>p.name.toLowerCase().includes(val)));
});

// DARK MODE
function toggleDark(){
  document.body.classList.toggle("dark");
}

// INIT
displayProducts(products);
updateCounts();
function increaseQty(id){
  cart[id]++;
  loadCart();
  updateCounts();
}

function decreaseQty(id){
  if(cart[id] > 1){
    cart[id]--;
  } else {
    delete cart[id];
  }
  loadCart();
  updateCounts();
}
function filterProducts(category){
  if(category === "all"){
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    displayProducts(filtered);
  }
}