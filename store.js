/* ===== Shared data + helpers. Every page loads this file. =====
   Data is kept in the browser's localStorage, so the admin page and the
   user pages see the same data (same browser, same site address). */
const ADMIN={email:"admin@glowvera.com",pass:"admin123"};   // change admin login here
const DEFAULT_PRODUCTS=[
 {id:1,name:"Vitamin C Serum",price:899,cat:"Serum",emoji:"🍊",img:"",best:true},
 {id:2,name:"Hydrating Moisturiser",price:649,cat:"Moisturiser",emoji:"💧",img:"",best:true},
 {id:3,name:"Gentle Foaming Cleanser",price:449,cat:"Cleanser",emoji:"🫧",img:"",best:true},
 {id:4,name:"SPF 50 Sunscreen",price:599,cat:"Sunscreen",emoji:"☀️",img:"",best:false},
 {id:5,name:"Night Repair Cream",price:999,cat:"Moisturiser",emoji:"🌙",img:"",best:false},
 {id:6,name:"Niacinamide Serum",price:699,cat:"Serum",emoji:"✨",img:"",best:true}];

const $=id=>document.getElementById(id);
const esc=s=>{const d=document.createElement("div");d.textContent=s;return d.innerHTML};
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
const DB={
 get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert("Storage full – use a smaller photo")}}
};
const getProducts=()=>DB.get("gv_products",DEFAULT_PRODUCTS);
const saveProducts=p=>DB.set("gv_products",p);
const getUsers=()=>DB.get("gv_users",[]);
const saveUsers=u=>DB.set("gv_users",u);
const getUser=()=>{const e=DB.get("gv_session",null);return e?getUsers().find(u=>u.email===e)||null:null};
const getCart=()=>{const u=getUser();return u?DB.get("gv_cart_"+u.email,{}):{}};
const saveCart=c=>{const u=getUser();if(u)DB.set("gv_cart_"+u.email,c);renderHeader()};
const cartCount=()=>Object.values(getCart()).reduce((a,b)=>a+b,0);
const getOrders=()=>DB.get("gv_orders",[]);
const saveOrders=o=>DB.set("gv_orders",o);
const getCats=()=>[...new Set(getProducts().map(p=>p.cat))];

function toast(t){let e=$("toast");if(!e){e=document.createElement("div");e.id="toast";document.body.appendChild(e)}
 e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),1800)}
function thumb(p){return p.img?`<img src="${p.img}" alt="">`:p.emoji}
function productCard(p){return `<div class="card"><div class="img">${thumb(p)}</div><div class="b">
 <strong>${esc(p.name)}</strong><span class="mut">${esc(p.cat)}</span><span class="price">${money(p.price)}</span>
 <button class="btn sm" onclick="addToCart(${p.id})">Add to cart</button></div></div>`}
function addToCart(id){
 if(!getUser()){toast("Please log in first");setTimeout(()=>location.href="account.html",900);return}
 const c=getCart();c[id]=(c[id]||0)+1;saveCart(c);toast("Added to cart 🛍️")}
function renderHeader(){
 const u=getUser(),page=location.pathname.split("/").pop()||"index.html";
 const a=(h,t)=>`<a href="${h}" class="${page===h?"on":""}">${t}</a>`;
 $("hdr").innerHTML=`<a class="logo" href="index.html">GLOWVERA</a><nav>${a("index.html","Home")}${a("products.html","Products")}
 ${a("cart.html","Cart<span class='badge'>"+cartCount()+"</span>")}${a("account.html",u?"Hi, "+esc(u.name.split(" ")[0]):"Login / Register")}</nav>`}
function compress(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
 const s=Math.min(1,500/Math.max(im.width,im.height)),c=document.createElement("canvas");
 c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);
 cb(c.toDataURL("image/jpeg",.75))};im.src=r.result};r.readAsDataURL(file)}
