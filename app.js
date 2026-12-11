const products = [
 {id:"bottle-01",name:"DAYLIGHT 保溫瓶",type:"bottle",desc:"霧面質感・日常隨行",price:890,color:"霧岩灰",capacity:"500 ml",tag:"BEST SELLER",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=85"},
 {id:"bottle-02",name:"STILL 保溫瓶",type:"bottle",desc:"俐落瓶身・輕盈好握",price:990,color:"砂岩白",capacity:"600 ml",tag:"NEW",image:"https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=85"},
 {id:"tumbler-01",name:"MORNING 隨行杯",type:"tumbler",desc:"咖啡時光・從容出發",price:790,color:"奶茶棕",capacity:"360 ml",tag:"DAILY ESSENTIAL",image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=85"},
 {id:"tumbler-02",name:"FORM 隨行杯",type:"tumbler",desc:"簡約杯型・桌上風景",price:850,color:"森林綠",capacity:"420 ml",tag:"LIMITED COLOR",image:"https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=800&q=85"}
];
const $ = (selector) => document.querySelector(selector);
const money = value => "NT$" + value.toLocaleString("zh-TW");
let cart = JSON.parse(localStorage.getItem("jianlin-cart") || "[]");
let activeFilter = "all";
const saveCart = () => { localStorage.setItem("jianlin-cart", JSON.stringify(cart)); renderCart(); };
function renderProducts(){
 const visible = products.filter(p => activeFilter === "all" || p.type === activeFilter);
 $("#product-grid").innerHTML = visible.map(p => `
 <article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
 <div class="product-info"><h3>${p.name}</h3><p>${p.desc} · ${p.capacity}</p><div class="product-foot"><span class="price">${money(p.price)}</span><button class="add-button" data-add="${p.id}">加入購物袋 ＋</button></div></div></article>`).join("");
}
function renderCart(){
 const count = cart.reduce((sum,item)=>sum+item.qty,0);
 const total = cart.reduce((sum,item)=>sum+item.qty*products.find(p=>p.id===item.id).price,0);
 $("#cart-count").textContent = count; $("#drawer-count").textContent = count; $("#subtotal").textContent = money(total);
 $("#cart-items").innerHTML = cart.length ? cart.map(item=>{
  const p=products.find(x=>x.id===item.id);
  return `<div class="cart-row"><img src="${p.image}" alt=""><div><h3>${p.name}</h3><p>${p.color} · ${p.capacity}</p><strong class="price">${money(p.price)}</strong><div class="qty-control"><button data-qty="${p.id}" data-delta="-1" aria-label="減少數量">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="增加數量">＋</button></div></div><button class="remove-item" data-remove="${p.id}">移除</button></div>`;
 }).join("") : '<p class="empty-cart">購物袋目前是空的。<br>挑選一件喜歡的日常物件吧。</p>';
 $("#checkout-button").disabled = cart.length === 0;
}
function openCart(){ $("#cart-drawer").classList.add("open");$("#overlay").classList.add("show");$("#cart-drawer").setAttribute("aria-hidden","false"); }
function closeCart(){ $("#cart-drawer").classList.remove("open");$("#overlay").classList.remove("show");$("#cart-drawer").setAttribute("aria-hidden","true"); }
$("#product-grid").addEventListener("click",e=>{
 const button=e.target.closest("[data-add]"); if(!button)return;
 const id=button.dataset.add; const item=cart.find(x=>x.id===id);
 if(item)item.qty++;else cart.push({id,qty:1});
 saveCart(); button.textContent="已加入 ✓"; setTimeout(()=>button.textContent="加入購物袋 ＋",1000);
});
$(".filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("#cart-items").addEventListener("click",e=>{
 const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");
 if(qty){const item=cart.find(x=>x.id===qty.dataset.qty);item.qty+=Number(qty.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x!==item);saveCart();}
 if(remove){cart=cart.filter(x=>x.id!==remove.dataset.remove);saveCart();}
});
$("#open-cart").addEventListener("click",openCart);$("#close-cart").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#checkout-button").addEventListener("click",()=>{
 if(!cart.length)return;
 const total=cart.reduce((s,i)=>s+i.qty*products.find(p=>p.id===i.id).price,0);
 $("#checkout-summary").innerHTML=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `${p.name} × ${i.qty}　${money(p.price*i.qty)}`;}).join("<br>")+ `<hr>合計：<strong>${money(total)}</strong>`;
 closeCart();$("#checkout-dialog").showModal();
});
$("#close-checkout").addEventListener("click",()=>$("#checkout-dialog").close());
$("#checkout-form").addEventListener("submit",e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 const order={reference:"JL-DEMO-"+Date.now().toString().slice(-7),createdAt:new Date().toISOString(),customer:{name:data.name,phone:data.phone,email:data.email,address:data.address},payment:data.payment,items:cart.map(x=>({...x})),total:cart.reduce((s,i)=>s+i.qty*products.find(p=>p.id===i.id).price,0)};
 $("#order-result").textContent="示範訂單已在此頁面建立，編號："+order.reference+"。這不是正式訂單，沒有收款或送出個資。";
 console.info("JIANLIN demo order (local only):",order);
 cart=[];saveCart();e.currentTarget.reset();
});
$("#newsletter-form").addEventListener("submit",e=>{e.preventDefault();$("#newsletter-message").textContent="感謝關注！正式訂閱功能將於網站後端上線後開放。";e.currentTarget.reset();});
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();
