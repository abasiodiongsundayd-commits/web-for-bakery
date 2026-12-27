/* ============================================================
   Golden Crumb Bakery — script.js
   Product data, cart system, filters, animations, form logic
   ============================================================ */

const PRODUCTS = [
  {id:1, name:"48h Sourdough Loaf", cat:"bread", price:8.50, stock: 20, img:"img/sourdough.png", desc:"Slow-fermented rustic loaf with a crackling crust and open crumb.", badge:"Bestseller"},
  {id:2, name:"Classic Croissant", cat:"pastry", price:3.75, stock: 40, img:"img/croissant.png", desc:"27 hand-laminated layers of French butter. Shatteringly crisp."},
  {id:3, name:"Flaky Croissant Box", cat:"pastry", price:14.00, stock: 19, img:"img/croissants.png", desc:"Box of 4 golden croissants — perfect for weekend breakfast.", badge:"Box of 4"},
  {id:4, name:"Raspberry-Pistachio Croissant", cat:"pastry", price:4.90, stock: 60, img:"img/raspberry.png", desc:"Filled with raspberry jam, topped with crushed Sicilian pistachio."},
  {id:5, name:"Chocolate Celebration Cake", cat:"cake", price:38.00, stock: 10, img:"img/cake.png", desc:"Moist chocolate layers, silky fudge frosting, rainbow sprinkles.", badge:"Custom"},
  {id:6, name:"Macaron Gift Box", cat:"sweet", price:19.50, stock: 30, img:"img/macarons.png", desc:"12 delicate macarons in rotating seasonal flavors."},
  {id:7, name:"Country Sourdough (Sliced)", cat:"bread", price:9.00, stock: 15, img:"img/sourdough2.png", desc:"Stone-milled country loaf, pre-sliced for easy toast."},
  {id:8, name:"Cinnamon Roll", cat:"pastry", price:4.50, stock: 50, img:"img/cinnamon-roll.png", desc:"Soft, gooey cinnamon swirl with warm vanilla glaze.", badge:"Fresh"},
  {id:9, name:"Blueberry Muffin", cat:"sweet", price:3.90, stock: 36, img:"img/blueberry-muffin.png", desc:"Moist muffin bursting with fresh blueberries and a crunchy top."},
  {id:10, name:"French Baguette", cat:"bread", price:4.50, stock: 28, img:"img/baguette.png", desc:"Crisp crust, soft inside — baked fresh every morning."},
  {id:11, name:"Red Velvet Cake Slice", cat:"cake", price:6.50, stock: 50, img:"img/red-velvet.png", desc:"Velvety red cake with silky cream cheese frosting."},
  {id:12, name:"Choc Chip Cookies Box", cat:"sweet", price:12.00, stock: 25, img:"img/cookies.png", desc:"Box of 6 thick, gooey chocolate chip cookies.", badge:"Box of 6"},
  {id:13, name:"Lemon Drizzle Cake", cat:"cake", price:6.00, stock: 34, img:"img/lemon-cake.png", desc:"Zesty lemon sponge with a sweet crunchy drizzle."},
  {id:14, name:"Banana Bread", cat:"bread", price:5.50, stock: 54, img:"img/banana-bread.png", desc:"Moist banana loaf with walnuts, best served warm."},
  {id:15, name:"Almond Croissant", cat:"pastry", price:4.75, stock: 20, img:"img/almond-croissant.png", desc:"Twice-baked croissant with almond cream and toasted almonds."},
  {id:16, name:"Cheese Danish", cat:"pastry", price:4.20, stock: 37, img:"img/cheese-danish.png", desc:"Flaky danish with creamy vanilla cheese filling."},
  {id:17, name:"Vanilla Cupcake", cat:"sweet", price:3.50, stock: 14, img:"img/vanilla-cupcake.png", desc:"Soft vanilla cupcake with fluffy buttercream."},
  {id:18, name:"Chocolate Brownie", cat:"sweet", price:4.00, stock: 39, img:"img/brownie.png", desc:"Fudgy brownie with a crackly top and gooey centre."},
  {id:19, name:"Garlic Bread", cat:"bread", price:5.00, stock: 11, img:"img/garlic-bread.png", desc:"Toasted bread with garlic butter and herbs."},
  {id:20, name:"Apple Pie Slice", cat:"cake", price:5.50, stock: 25, img:"img/apple-pie.png", desc:"Classic apple pie with cinnamon and flaky lattice crust."},
  {id:21, name:"Strawberry Tart", cat:"sweet", price:6.00, stock: 32, img:"img/strawberry-tart.png", desc:"Crisp tart shell with vanilla custard and fresh strawberries."},
  {id:22, name:"Chocolate Muffin", cat:"sweet", price:3.75, stock: 12, img:"img/chocolate-muffin.png", desc:"Rich chocolate muffin loaded with chocolate chips."},
  {id:23, name:"Plain Bagel", cat:"bread", price:2.50, stock: 45, img:"img/bagel.png", desc:"Chewy golden bagel — perfect with cream cheese."},
  {id:24, name:"Pain au Chocolat", cat:"pastry", price:4.25, stock: 34, img:"img/pain-chocolat.png", desc:"Flaky pastry with two bars of dark chocolate."},
  {id:25, name:"Carrot Cake Slice", cat:"cake", price:6.00, stock: 39, img:"img/carrot-cake.png", desc:"Spiced carrot cake with cream cheese frosting and walnuts."},
  {id:26, name:"Sugar Cookies", cat:"sweet", price:3.00, stock: 33, img:"img/sugar-cookies.png", desc:"Soft sugar cookies with a light vanilla glaze."},
  {id:27, name:"Focaccia", cat:"bread", price:6.50, stock: 22, img:"img/focaccia.png", desc:"Olive oil focaccia with rosemary and sea salt."},
  {id:28, name:"Cinnamon Swirl Bread", cat:"bread", price:7.00, stock: 29, img:"img/cinnamon-bread.png", desc:"Soft loaf swirled with cinnamon sugar."},
  {id:29, name:"Chocolate Eclair", cat:"sweet", price:4.80, stock: 35, img:"img/eclair.png", desc:"Choux pastry filled with vanilla cream, topped with chocolate."},
  {id:30, name:"Lemon Tart", cat:"sweet", price:5.20, stock: 43, img:"img/lemon-tart.png", desc:"Tangy lemon curd in a buttery tart shell."},
  {id:31, name:"Cheesecake Slice", cat:"cake", price:6.80, stock: 54, img:"img/cheesecake.png", desc:"Creamy New York cheesecake with a biscuit base."},
  {id:32, name:"Soft Pretzel", cat:"pastry", price:3.20, stock: 28, img:"img/pretzel.png", desc:"Warm salted pretzel with a golden crust."},
  {id:33, name:"Croissant Sandwich", cat:"pastry", price:7.50, stock: 31, img:"img/croissant-sandwich.png", desc:"Buttery croissant with cheese, egg and fresh greens."},
  {id:34, name:"Oatmeal Cookie", cat:"sweet", price:2.80, stock: 46, img:"img/oatmeal-cookie.png", desc:"Chewy oatmeal cookie with raisins and cinnamon."},
  {id:35, name:"Sourdough Baguette", cat:"bread", price:5.20, stock: 29, img:"img/sourdough-baguette.png", desc:"Long sourdough baguette with a crisp crust."},
  {id:36, name:"Mini Birthday Cake", cat:"cake", price:18.00, stock: 58, img:"img/birthday-cake.png", desc:"Mini vanilla birthday cake with sprinkles and candles.", badge:"Custom"},
  {id:37, name:"Berry Danish", cat:"pastry", price:4.60, stock: 20, img:"img/berry-danish.png", desc:"Flaky danish topped with mixed berries and glaze."},
  {id:38, name:"Choco Croissant", cat:"pastry", price:4.10, stock: 40, img:"img/choco-croissant.png", desc:"Golden croissant filled with melted chocolate."},
  {id:39, name:"Peach Cobbler", cat:"sweet", price:5.80, stock: 30, img:"img/peach-cobbler.png", desc:"Warm peach cobbler with a golden biscuit topping."},
  {id:40, name:"Brioche Loaf", cat:"bread", price:7.50, stock: 10, img:"img/brioche.png", desc:"Rich, buttery brioche — perfect for toast or French toast."},
];

let cart = {}; // id -> qty
const money = n => "$" + n.toFixed(2);

/* ------- RENDER PRODUCTS ------- */
function renderProducts(cat="all"){
  const grid = document.getElementById("productGrid");
  const items = PRODUCTS.filter(p => cat==="all" || p.cat===cat);
  grid.innerHTML = items.map(p => `
    <article class="card reveal">
      <div class="card-img">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="card-foot">
          <span class="price">${money(p.price)}</span>
          ${p.stock === 0 ? `<button class="add-btn" disabled style="background:#ccc; cursor:not-allowed;">Out of Stock</button>` : `<button class="add-btn" data-id="${p.id}">Add to Cart</button>`}
</div>
<p style="font-size:13px; margin:8px 0 0; color:${p.stock === 0 ? 'red' : p.stock <= 3 ? '#e67e22' : 'green'}; font-weight:600;">${p.stock === 0 ? '❌ Out of Stock' : p.stock <= 3 ? `⚠️ Only ${p.stock} left!` : `✅ ${p.stock} available`}</p>
        
      </div>
    </article>`).join("");
  observeReveals();
}

/* ------- FILTERS ------- */
document.querySelectorAll(".filter").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    renderProducts(btn.dataset.cat);
  });
});

/* ------- CART ------- */
document.addEventListener("click", e=>{
  const btn = e.target.closest(".add-btn");
  if(btn) addToCart(+btn.dataset.id);
});

function addToCart(id){
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;

  if(p.stock <= 0){
    showToast("Sorry, " + p.name + " is out of stock!");
    return;
  }

  p.stock--;
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  renderProducts();
  showToast("Added to basket ✓");
}

function changeQty(id, delta){
  const p = PRODUCTS.find(x => x.id === id);
  if(delta > 0){
    if(!p || p.stock <= 0){
      showToast("No more stock for " + (p ? p.name : "this item"));
      return;
    }
    p.stock--;
  }
  if(delta < 0 && p){
    p.stock++;
  }
  cart[id] += delta;
  if(cart[id] <= 0) delete cart[id];
  updateCart();
  renderProducts();
}

function updateCart(){
  const entries = Object.entries(cart);
  const count = entries.reduce((s,[,q])=>s+q,0);
  const total = entries.reduce((s,[id,q])=>s + PRODUCTS.find(p=>p.id==id).price*q, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  document.getElementById("checkoutBtn").disabled = count===0;

  const box = document.getElementById("cartItems");
  if(!entries.length){
    box.innerHTML = `<div class="empty-cart">Your basket is empty.<br>Go grab something warm! 🥐</div>`;
    return;
  }
  box.innerHTML = entries.map(([id,q])=>{
    const p = PRODUCTS.find(p=>p.id==id);
    return `<div class="cart-item">
      <img src="${p.img}" alt="${p.name}">
      <div class="ci-info"><h4>${p.name}</h4><div class="ci-price">${money(p.price)} each</div></div>
      <div class="qty">
        <button onclick="changeQty(${id},-1)">−</button>
        <span>${q}</span>
        <button onclick="changeQty(${id},1)">+</button>
      </div>
    </div>`;
  }).join("");
}

function toggleCart(open){
  document.getElementById("drawer").classList.toggle("open", open);
  document.getElementById("overlay").classList.toggle("open", open);
}

function checkout(){
  const entries = Object.entries(cart);
  if(!entries.length) return;

  let msg = "Hello Golden Crumb Bakery! I want to order:\n\n";
  let total = 0;

  entries.forEach(([id,q])=>{
    const p = PRODUCTS.find(p=>p.id==id);
    const sub = p.price * q;
    total += sub;
    msg += "• " + q + " x " + p.name + " - $" + sub.toFixed(2) + "\n";
  });

  msg += "\nTotal: $" + total.toFixed(2);
  msg += "\n\nMy name: ";
  msg += "\nMy address: ";

  // PUT YOUR WHATSAPP NUMBER HERE - no +, no space, with 234
  // Example: if your number na 0803 123 4567, write 2348031234567
  const myNumber = "2349166800985";

  window.open("https://wa.me/" + myNumber + "?text=" + encodeURIComponent(msg), "_blank");

  toggleCart(false);
  cart = {};
  updateCart();
  showToast("Opening WhatsApp... send the message to complete your order ✓");
}
document.getElementById("checkoutBtn").addEventListener("click", checkout);

/* ------- TOAST ------- */
let toastTimer;
function showToast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 2400);
}

/* ------- CONTACT FORM ------- */
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const msg = document.getElementById("cMsg").value.trim();

  if(!name || !email.includes("@") || !msg){
    document.getElementById("formMsg").textContent = "Please fill in all fields with a valid email.";
    return;
  }

  let text = "New message from Golden Crumb website:\n\nName: " + name + "\nEmail: " + email + "\nMessage: " + msg;
  window.open("https://wa.me/2349166800985?text=" + encodeURIComponent(text), "_blank");

  document.getElementById("formMsg").textContent = "Opening WhatsApp... press Send to send your message ✓";
  e.target.reset();
});

/* ------- MOBILE NAV ------- */
document.getElementById("burger").addEventListener("click", ()=>{
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll(".nav-links a").forEach(a=>
  a.addEventListener("click", ()=>document.getElementById("navLinks").classList.remove("open"))
);

/* ------- SCROLL REVEAL ------- */
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("visible"); io.unobserve(en.target);} });
},{threshold:.12});
function observeReveals(){
  document.querySelectorAll(".reveal:not(.visible)").forEach(el=>io.observe(el));
}

/* ------- ANIMATED COUNTERS ------- */
const counterIO = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target/60));
    const timer = setInterval(()=>{
      cur += step;
      if(cur >= target){ cur = target; clearInterval(timer); }
      el.textContent = cur;
    }, 30);
    counterIO.unobserve(el);
  });
},{threshold:.5});
document.querySelectorAll("[data-count]").forEach(el=>counterIO.observe(el));

/* duplicate marquee content for a seamless loop */
const mq = document.getElementById("marquee");
mq.innerHTML += mq.innerHTML;

/* ------- HERO SLIDESHOW - CHANGING PICTURES ------- */
const heroImages = [
  "img/phero-bg.jpg",
  "img/croissants.png",
  "img/cake.png",
  "img/sourdough.png"
];
let heroIndex = 0;
const heroSection = document.querySelector(".hero");

setInterval(() => {
  heroIndex = (heroIndex + 1) % heroImages.length;
  heroSection.style.backgroundImage = `linear-gradient(rgba(250,246,240,.82),rgba(250,246,240,.55)),url("${heroImages[heroIndex]}")`;
},4000); // 4000 = change every 4 seconds

/* ------- INIT ------- */
renderProducts();
updateCart();
observeReveals();
