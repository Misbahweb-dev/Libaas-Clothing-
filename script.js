const SHOP_NUMBER = MY_WHATSAPP.replace(/\D/g,"").replace(/^0/,"92");
// Customer ke asli reviews yahan add karein: ["Naam", 5, "Review"]
const REVIEWS = [];
const DELIVERY = 300;
const CATS = {women:"Women", men:"Men", tees:"Oversized T-Shirts"};
// name, description, photos (photos.js se)
const products = [
 ["Mint Green Embroidered 2 Piece","Long mint kameez with a detailed copper thread neckline, lace and pintuck sleeves, and straight trousers. Elegant for Eid and dawats.",P.mint,4000,"women","Swiss cotton"],
 ["Fuchsia Printed 3 Piece","Sleeveless printed kameez with white embroidered front, matching shalwar and printed dupatta. Bright and festive.",P.fuchsia,4000,"women","Swiss cotton"],
 ["Chocolate Brown 2 Piece","Rich brown kameez with tonal embroidery on neck, sleeves and hem, with matching trousers.",P.choco,4000,"women","Swiss cotton"],
 ["Rose Pink 2 Piece","Flowing rose pink shirt with floral thread work and border, paired with a relaxed shalwar.",P.rose,4000,"women","Swiss cotton"],
 ["Baby Pink Floral 2 Piece","Soft baby pink shirt with white embroidery and small flowers, with matching wide trousers.",P.baby,4000,"women","Swiss cotton"],
 ["Coffee Star 2 Piece","Coffee brown shirt with star and floral embroidery, with a cream shalwar.",P.coffee,4000,"women","Swiss cotton"],
 ["Black Garden 2 Piece","Black kameez with green leaves, birds and pink flowers embroidered, with black trousers.",P.black,4000,"women","Swiss cotton"],
 ["Sky Blue Embroidered 3 Piece","Embroidered sky blue kameez with trousers and a royal blue dupatta. A graceful festive look.",P.blue,4000,"women","Swiss cotton"],
 ["Maroon Embroidered 3 Piece","Deep maroon kameez with rich embroidery, scalloped trousers and printed dupatta.",P.maroon,4000,"women","Swiss cotton"],
 ["Camel Formal Shirt","Full sleeve button-down shirt in warm camel. Smart for office and events.",P.camel,2000,"men","Cotton"],
 ["Black Half Sleeve Shirt","Clean black button shirt, easy to style with light trousers.",P.blackshirt,2000,"men","Cotton"],
 ["White Graphic Oversized Tee","Relaxed white tee with a bold black chest print.",P.bat,1500,"tees","Cotton"],
 ["Pakistan 19 Oversized Tee","White varsity style tee with striped sleeves and hem.",P.pk,1500,"tees","Cotton"],
 ["Beige Graphic Tee","Soft beige crew neck tee with a small embroidered chest design.",P.beige,1500,"tees","Cotton"]
];

document.getElementById("wa").href = "https://wa.me/" + SHOP_NUMBER + "?text=" + encodeURIComponent("Assalam o alaikum, mujhe kapron ke bare me poochna hai.");
const $ = id => document.getElementById(id);
let cart = [], list = [], fromCart = true, cur = 0, shot = 0;
try { cart = JSON.parse(localStorage.getItem("cart3")) || []; } catch(e) {}

function show(cat){
  $("menu").style.display = "none";
  $("heading").textContent = CATS[cat] || "All Products";
  $("grid").innerHTML = products.map((p,i)=> cat!=="all" && p[4]!==cat ? "" : `<button class="card" onclick="openProduct(${i})"><img src="${p[2][0]}" alt="${p[0]}"><h3>${p[0]}</h3><b>Rs. ${p[3]}</b></button>`).join("");
}
function goTo(cat){ show(cat); $("heading").scrollIntoView({behavior:"smooth", block:"center"}); }
function toggleMenu(){ $("menu").style.display = $("menu").style.display==="block" ? "none" : "block"; }
$("menu").innerHTML = `<button onclick="goTo('all')">All Products</button>` + Object.keys(CATS).map(c=>`<button onclick="goTo('${c}')">${CATS[c]}</button>`).join("");
$("cats").innerHTML = Object.keys(CATS).map(c=>`<button onclick="goTo('${c}')"><img src="${products.find(p=>p[4]===c)[2][0]}" alt=""><span>${CATS[c]}</span></button>`).join("");
show("all");

let mine = [];
try { mine = JSON.parse(localStorage.getItem("reviews")) || []; } catch(e) {}
const safe = t => String(t).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function drawReviews(){
  const all = REVIEWS.concat(mine);
  $("revs").innerHTML = all.length ? all.map(r=>`<div class="rev"><b>${safe(r[0])}</b> ${"★".repeat(r[1])}<br>${safe(r[2])}</div>`).join("") : "<p>No reviews yet. Be the first.</p>";
}
function sendReview(){
  const n=$("rname").value.trim(), t=$("rtext").value.trim(), s=+$("stars").value;
  if(!n || !t){ $("rmsg").textContent="Please write your name and review."; return; }
  mine.push([n,s,t]);
  try { localStorage.setItem("reviews", JSON.stringify(mine)); } catch(e) {}
  drawReviews(); $("rtext").value=""; $("rmsg").textContent="Thank you! Press Send in WhatsApp to share it with us.";
  window.open("https://wa.me/"+SHOP_NUMBER+"?text="+encodeURIComponent(`Review from ${n}: ${s}/5\n${t}`), "_blank");
}
drawReviews();

function panel(html){ $("box").innerHTML = `<button onclick="closePanel()">← Back to shop</button>` + html; $("panel").style.display = "block"; }
function closePanel(){ $("panel").style.display = "none"; }

function openProduct(i){
  cur = i; shot = 0;
  const p = products[i];
  panel(`<div class="photo"><img id="big" src="${p[2][0]}" alt="${p[0]}">
    <button style="left:6px" onclick="move(-1)" aria-label="Previous photo">‹</button>
    <button style="right:6px" onclick="move(1)" aria-label="Next photo">›</button></div>
    <p id="num">1 / ${p[2].length}</p>
    <h2>${p[0]}</h2><h3>Rs. ${p[3]}</h3>
    <p>${p[1]}</p><p><b>Fabric:</b> ${p[5]}<br><b>Payment:</b> Cash on Delivery<br><b>Delivery:</b> Rs. ${DELIVERY}, all over Pakistan</p>
    <label>Size <select id="size"><option>Small</option><option selected>Medium</option><option>Large</option><option>XL</option></select></label>
    <button id="addBtn" onclick="add()">Add to cart</button>
    <button class="main" onclick="buy()">Buy now</button>`);
  $("panel").scrollTop = 0;
}
function move(d){
  const ph = products[cur][2];
  shot = (shot + d + ph.length) % ph.length;
  $("big").src = ph[shot];
  $("num").textContent = (shot+1) + " / " + ph.length;
}
function save(){
  try { localStorage.setItem("cart3", JSON.stringify(cart)); } catch(e) {}
  $("count").textContent = cart.reduce((s,c)=>s+c.qty,0);
}
const chosen = () => ({name:products[cur][0], price:products[cur][3], size:$("size").value, qty:1});
function add(){
  const n = chosen(), old = cart.find(c=>c.name===n.name && c.size===n.size);
  old ? old.qty++ : cart.push(n);
  save(); $("addBtn").textContent = "Added to cart ✓";
}
function buy(){ list = [chosen()]; fromCart = false; checkout(); }
function openCart(){ list = cart; fromCart = true; checkout(); }
function change(i,d){ list[i].qty += d; if(list[i].qty<1) list.splice(i,1); if(fromCart) save(); checkout(); }
const subtotal = () => list.reduce((s,c)=>s+c.qty*c.price,0);

function checkout(){
  const ids = ["cname","phone","city","address"], old = ids.map(id=>$(id) ? $(id).value : "");
  if(!list.length){ panel("<h2>Your cart is empty</h2>"); return; }
  panel(`<h2>Your order</h2>` + list.map((c,i)=>`<div class="row"><span>${c.name} (${c.size})<br>Rs. ${c.qty*c.price}</span>
    <span style="white-space:nowrap"><button onclick="change(${i},-1)">-</button> ${c.qty} <button onclick="change(${i},1)">+</button></span></div>`).join("") +
    `<p>Items: Rs. ${subtotal()}<br>Delivery: Rs. ${DELIVERY}</p><h3>Total: Rs. ${subtotal()+DELIVERY}</h3>
    <input id="cname" placeholder="Your name"><input id="phone" type="tel" placeholder="Phone number">
    <input id="city" placeholder="City"><textarea id="address" rows="3" placeholder="Full address"></textarea>
    <p id="msg" role="alert"></p><button class="main" onclick="order()">Place order on WhatsApp (COD)</button>`);
  ids.forEach((id,i)=>$(id).value = old[i]);
}
function order(){
  const [n,ph,city,a] = ["cname","phone","city","address"].map(id=>$(id).value.trim());
  if(!n || !ph || !city || !a){ $("msg").textContent = "Please fill all boxes."; return; }
  const items = list.map(c=>`${c.qty} x ${c.name} (${c.size})`).join("\n");
  const text = `New order\n${items}\nItems: Rs. ${subtotal()}\nDelivery: Rs. ${DELIVERY}\nTotal: Rs. ${subtotal()+DELIVERY}\nCash on Delivery\n\nName: ${n}\nPhone: ${ph}\nCity: ${city}\nAddress: ${a}`;
  window.open("https://wa.me/" + SHOP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
}
save();
