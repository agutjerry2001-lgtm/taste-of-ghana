import { useState, useEffect } from "react";

/* ─── Google Fonts ─── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,800;1,400&family=Outfit:wght@300;400;500;600;700&display=swap');
  `}</style>
);

/* ─── DATA ─── */
const DISHES = [
  { id:1,  name:"Jollof Rice", category:"Main Course", cuisine:"Ghanaian", price:45, desc:"Ghana's crown jewel — smoky tomato-based rice slow-cooked to perfection over open flame.", img:"🍚", rating:4.9, reviews:312, ingredients:["Long-grain rice","Tomato purée","Scotch bonnet","Onions","Chicken stock","Bay leaves"], note:"This dish is a national treasure, born in the Senegambia region and perfected across West Africa.", tag:"Bestseller" },
  { id:2,  name:"Fufu & Light Soup", category:"Main Course", cuisine:"Ghanaian", price:55, desc:"Hand-pounded cassava and plantain served with rich, peppery light soup and choice of protein.", img:"🍲", rating:4.8, reviews:204, ingredients:["Cassava","Plantain","Tomatoes","Scotch bonnet","Goat/Chicken","Spices"], note:"Fufu is best enjoyed by hand — a deeply communal dining experience.", tag:"Traditional" },
  { id:3,  name:"Kelewele", category:"Appetizers", cuisine:"Ghanaian", price:25, desc:"Spiced fried plantain cubes tossed in ginger, chili and cloves. Crispy outside, soft inside.", img:"🌶️", rating:4.7, reviews:178, ingredients:["Ripe plantain","Ginger","Chili","Cloves","Salt","Oil"], note:"A beloved Accra street food, now elevated with our house spice blend.", tag:"Vegan" },
  { id:4,  name:"Waakye", category:"Main Course", cuisine:"Ghanaian", price:40, desc:"Rice and beans cooked with sorghum leaves for a distinctive reddish hue. Served with spaghetti & stew.", img:"🍛", rating:4.8, reviews:289, ingredients:["Rice","Black-eyed peas","Sorghum leaves","Wele","Plantain","Egg"], note:"A Northern Ghana staple that conquered the entire country.", tag:"Popular" },
  { id:5,  name:"Ebunuebunu (Green Soup)", category:"Main Course", cuisine:"Ghanaian", price:50, desc:"Aromatic green soup with kontomire, garden eggs, and protein simmered in palm nut broth.", img:"🥬", rating:4.6, reviews:134, ingredients:["Kontomire","Garden eggs","Palm nut","Onions","Crayfish","Smoked fish"], note:"An Akan classic rich in iron and tradition.", tag:"Healthy" },
  { id:6,  name:"Red Red", category:"Main Course", cuisine:"Ghanaian", price:38, desc:"Black-eyed bean stew cooked in red palm oil with ripe plantain on the side.", img:"🫘", rating:4.7, reviews:156, ingredients:["Black-eyed peas","Palm oil","Onions","Tomatoes","Shrimp","Ripe plantain"], note:"The red of palm oil paired with red plantain gives this dish its poetic name.", tag:"Vegan" },
  { id:7,  name:"Grilled Salmon Fillet", category:"Main Course", cuisine:"Continental", price:95, desc:"Atlantic salmon fillet grilled with herb butter, lemon, and served with asparagus & mashed potato.", img:"🐟", rating:4.8, reviews:167, ingredients:["Salmon fillet","Herb butter","Lemon","Asparagus","Yukon Gold potatoes","Dill"], note:"Sourced fresh, never frozen. Grilled to order.", tag:"Premium" },
  { id:8,  name:"Beef Tenderloin", category:"Main Course", cuisine:"Continental", price:120, desc:"200g prime beef tenderloin with red wine reduction, truffle mash and glazed baby carrots.", img:"🥩", rating:4.9, reviews:98, ingredients:["Beef tenderloin","Red wine","Truffle oil","Baby carrots","Cream","Shallots"], note:"Our Executive Chef's signature continental dish.", tag:"Chef's Pick" },
  { id:9,  name:"Pasta Carbonara", category:"Main Course", cuisine:"Continental", price:65, desc:"Classic Roman carbonara with guanciale, egg yolk, Pecorino Romano and freshly cracked black pepper.", img:"🍝", rating:4.6, reviews:201, ingredients:["Spaghetti","Guanciale","Egg yolks","Pecorino Romano","Black pepper","Parmesan"], note:"No cream — purists only. Authentic Roman recipe.", tag:"Classic" },
  { id:10, name:"Waakye Continental Fusion", category:"Main Course", cuisine:"Fusion", price:68, desc:"Traditional Waakye elevated with continental mushroom sauce, grilled chicken and microgreens.", img:"🍽️", rating:4.9, reviews:87, ingredients:["Waakye base","Mushroom sauce","Grilled chicken","Microgreens","Truffle oil","Fried plantain"], note:"Our boldest creation — where Ghana meets Europe on one plate.", tag:"Fusion" },
  { id:11, name:"Red Red Tacos", category:"Main Course", cuisine:"Fusion", price:55, desc:"Street tacos loaded with spiced bean stew, mango salsa, avocado and crispy kelewele bites.", img:"🌮", rating:4.8, reviews:112, ingredients:["Corn tortillas","Red red beans","Mango salsa","Avocado","Kelewele","Coriander"], note:"The internet's most requested item on our fusion menu.", tag:"Fusion" },
  { id:12, name:"Sobolo (Hibiscus)", category:"Beverages", cuisine:"Ghanaian", price:18, desc:"Chilled hibiscus flower drink infused with ginger, cloves and a hint of pineapple.", img:"🥤", rating:4.9, reviews:445, ingredients:["Hibiscus petals","Fresh ginger","Cloves","Pineapple","Honey","Mint"], note:"Ghana's most refreshing drink — naturally caffeine-free and antioxidant-rich.", tag:"Bestseller" },
  { id:13, name:"Chin Chin", category:"Desserts", cuisine:"Ghanaian", price:20, desc:"Golden-fried dough snacks seasoned with nutmeg and vanilla. Crunchy, sweet, addictive.", img:"🍪", rating:4.7, reviews:267, ingredients:["Flour","Sugar","Nutmeg","Vanilla","Butter","Evaporated milk"], note:"A festive snack now enjoyed year-round at Taste of Ghana.", tag:"Snack" },
  { id:14, name:"Mango Sorbet", category:"Desserts", cuisine:"Fusion", price:28, desc:"House-made mango sorbet with a sprinkle of Ghanaian spices — a tropical palate cleanser.", img:"🥭", rating:4.8, reviews:143, ingredients:["Fresh mango","Sugar syrup","Lime juice","Chili flakes","Mint"], note:"Made fresh daily. Contains no dairy.", tag:"Vegan" },
  { id:15, name:"Tilapia Fry", category:"Main Course", cuisine:"Ghanaian", price:60, desc:"Whole Volta River tilapia, marinated in spices and deep-fried to golden perfection. Served with banku.", img:"🐠", rating:4.9, reviews:334, ingredients:["Fresh tilapia","Ginger","Garlic","Scotch bonnet","Lime","Corn dough (banku)"], note:"A beloved riverside classic from the Volta region.", tag:"Popular" },
];

const INITIAL_REVIEWS = {
  1:[{name:"Ama",rating:5,comment:"Perfectly spiced and so comforting!"},{name:"Kwame",rating:4,comment:"Love the aroma, would order again."}],
  3:[{name:"Yaa",rating:5,comment:"Crunchy and perfectly seasoned."},{name:"Kofi",rating:4,comment:"A tasty street snack with great heat."}],
  10:[{name:"Nana",rating:5,comment:"Fusion done beautifully."}],
};

const HERO_SLIDES = [
  { dish:"Jollof Rice", subtitle:"Ghana's Crown Jewel", tag:"Voted #1 in West Africa", bg:"linear-gradient(135deg,#7B1C0E 0%,#C0392B 40%,#E8541A 100%)", emoji:"🍚" },
  { dish:"Waakye Continental Fusion", subtitle:"Where Tradition Meets Innovation", tag:"Chef's Special", bg:"linear-gradient(135deg,#1B4332 0%,#2D6A4F 45%,#52B788 100%)", emoji:"🍽️" },
  { dish:"Grilled Tilapia + Banku", subtitle:"From Volta River to Your Table", tag:"Daily Fresh Catch", bg:"linear-gradient(135deg,#7B4D00 0%,#D4A017 45%,#F5C842 100%)", emoji:"🐠" },
  { dish:"Fufu & Light Soup", subtitle:"A Taste of Home", tag:"Traditional Favourite", bg:"linear-gradient(135deg,#3D0C02 0%,#8B2500 40%,#C0392B 100%)", emoji:"🍲" },
];

const REGIONS = [
  { name:"Greater Accra", dishes:["Waakye","Kelewele","Tilapia Fry"], x:48, y:72 },
  { name:"Ashanti", dishes:["Fufu & Light Soup","Abunuabunu","Kontomire Stew"], x:35, y:52 },
  { name:"Northern", dishes:["Tuo Zaafi","Dawa Dawa Soup","Sinasara"], x:42, y:20 },
  { name:"Western", dishes:["Fante Fante","Abenkwan","Nkontomire"], x:22, y:65 },
  { name:"Volta", dishes:["Akple & Fetri Detsi","Tilapia","Banku"], x:68, y:55 },
  { name:"Brong-Ahafo", dishes:["Nkontomire","Fufu","Ampesi"], x:32, y:38 },
];

/* ─── CART STORE ─── */
function useCart() {
  const [items, setItems] = useState(()=>{
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(()=>{
    if (typeof window !== "undefined") {
      window.localStorage.setItem("cartItems", JSON.stringify(items));
    }
  },[items]);

  const add = (dish) => setItems(p => {
    const ex = p.find(i=>i.id===dish.id);
    if(ex) return p.map(i=>i.id===dish.id?{...i,qty:i.qty+1}:i);
    return [...p,{...dish,qty:1}];
  });
  const remove = (id) => setItems(p=>p.filter(i=>i.id!==id));
  const dec = (id) => setItems(p=>p.map(i=>i.id===id?{...i,qty:i.qty-1}:i).filter(i=>i.qty>0));
  const clear = () => setItems([]);
  const total = items.reduce((s,i)=>s+i.price*i.qty,0);
  const count = items.reduce((s,i)=>s+i.qty,0);
  return { items, add, remove, dec, clear, total, count };
}

/* ─── STAR RATING ─── */
const Stars = ({rating}) => (
  <span style={{color:"#D4A017",fontSize:12}}>
    {"★".repeat(Math.floor(rating))}{"☆".repeat(5-Math.floor(rating))} <span style={{color:"#888",fontSize:11}}>{rating}</span>
  </span>
);

/* ─── BADGE ─── */
const Badge = ({tag}) => {
  const colors = {
    "Bestseller":"#C0392B","Traditional":"#8B4513","Vegan":"#2D6A4F","Popular":"#1A5276",
    "Healthy":"#196F3D","Premium":"#7D6608","Chef's Pick":"#6C3483","Fusion":"#E8541A",
    "Classic":"#2C3E50","Snack":"#A04000","Chef's Special":"#6C3483"
  };
  return <span style={{background:colors[tag]||"#555",color:"#fff",fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20,fontFamily:"Outfit",letterSpacing:0.5}}>{tag}</span>;
};

/* ─── DISH CARD ─── */
const DishCard = ({dish,onAdd,onView,dark,favorite,onToggleFavorite}) => {
  const [hov,setHov]=useState(false);
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{
        background:dark?"#1E110A":"#FFF",
        border:`1px solid ${dark?"#3A1F0F":"#F0E6DA"}`,
        borderRadius:16,overflow:"hidden",cursor:"pointer",
        transform:hov?"translateY(-6px) scale(1.01)":"translateY(0) scale(1)",
        boxShadow:hov?"0 16px 40px rgba(192,57,43,0.25)":"0 2px 8px rgba(0,0,0,0.06)",
        transition:"all 0.3s cubic-bezier(0.34,1.56,0.64,1)",display:"flex",flexDirection:"column"
      }}>
      {/* Image area */}
      <div onClick={()=>onView(dish)} style={{background:dark?"#2C1810":"#FDF0E0",height:140,display:"flex",alignItems:"center",justifyContent:"center",fontSize:72,position:"relative",borderBottom:`1px solid ${dark?"#3A1F0F":"#F0E6DA"}`}}>
        {dish.emoji||dish.img}
        <div style={{position:"absolute",top:10,right:10}}><Badge tag={dish.tag} dark={dark}/></div>
        <div style={{position:"absolute",top:10,left:10,background:"rgba(0,0,0,0.6)",color:"#fff",fontSize:10,padding:"2px 7px",borderRadius:12,fontFamily:"Outfit"}}>{dish.cuisine}</div>
        <button onClick={e=>{e.stopPropagation();onToggleFavorite(dish);}} style={{position:"absolute",bottom:10,right:10,width:34,height:34,borderRadius:50,border:"none",background:favorite?"#D4A017":"rgba(255,255,255,0.92)",color:favorite?"#2C1810":"#555",cursor:"pointer",fontSize:16,boxShadow:"0 6px 18px rgba(0,0,0,0.12)"}}>{favorite?"★":"☆"}</button>
      </div>
      {/* Content */}
      <div style={{padding:"14px 16px 16px",flex:1,display:"flex",flexDirection:"column"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
          <h3 style={{fontFamily:"Playfair Display",fontSize:16,fontWeight:700,color:dark?"#FDF6EC":"#2C1810",margin:0,lineHeight:1.3,flex:1}}>{dish.name}</h3>
          <span style={{fontFamily:"Outfit",fontSize:17,fontWeight:700,color:"#C0392B",marginLeft:8,whiteSpace:"nowrap"}}>GH₵{dish.price}</span>
        </div>
        <Stars rating={dish.rating}/>
        <p style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#8B6355",margin:"8px 0 12px",lineHeight:1.5,flex:1}}>{dish.desc}</p>
        <button onClick={()=>onAdd(dish)} style={{
          background:"linear-gradient(135deg,#C0392B,#E8541A)",color:"#fff",border:"none",borderRadius:8,
          padding:"9px 0",fontFamily:"Outfit",fontSize:13,fontWeight:600,cursor:"pointer",width:"100%",
          transition:"opacity 0.2s",letterSpacing:0.3
        }} onMouseEnter={e=>e.target.style.opacity=0.85} onMouseLeave={e=>e.target.style.opacity=1}>
          + Add to Cart
        </button>
      </div>
    </div>
  );
};

/* ─── CART SIDEBAR ─── */
const CartSidebar = ({cart,onClose,onCheckout,dark}) => {
  const [promo,setPromo]=useState(""); const [applied,setApplied]=useState(false);
  const discount = applied?cart.total*0.1:0;
  return (
    <div style={{position:"fixed",inset:0,zIndex:1000,display:"flex"}}>
      <div onClick={onClose} style={{flex:1,background:"rgba(0,0,0,0.55)",backdropFilter:"blur(4px)"}}/>
      <div style={{width:360,background:dark?"#1A0D06":"#FFF",height:"100%",overflowY:"auto",display:"flex",flexDirection:"column",boxShadow:"-8px 0 40px rgba(0,0,0,0.3)"}}>
        <div style={{padding:"24px 24px 16px",borderBottom:`1px solid ${dark?"#3A1F0F":"#F0E6DA"}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h2 style={{fontFamily:"Playfair Display",fontSize:22,color:dark?"#FDF6EC":"#2C1810",margin:0}}>Your Order</h2>
          <button onClick={onClose} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:dark?"#BBA090":"#8B6355"}}>✕</button>
        </div>
        <div style={{flex:1,padding:16,overflowY:"auto"}}>
          {cart.items.length===0?(
            <div style={{textAlign:"center",padding:"60px 20px",color:dark?"#BBA090":"#8B6355"}}>
              <div style={{fontSize:56}}>🍽️</div>
              <p style={{fontFamily:"Outfit",marginTop:12}}>Your cart is empty</p>
            </div>
          ):cart.items.map(item=>(
            <div key={item.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:`1px solid ${dark?"#2C1810":"#F5EDE6"}`}}>
              <div style={{fontSize:32}}>{item.img}</div>
              <div style={{flex:1}}>
                <p style={{fontFamily:"Outfit",fontWeight:600,fontSize:14,color:dark?"#FDF6EC":"#2C1810",margin:0}}>{item.name}</p>
                <p style={{fontFamily:"Outfit",fontSize:12,color:"#C0392B",margin:"2px 0 0"}}>GH₵{item.price} × {item.qty}</p>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <button onClick={()=>cart.dec(item.id)} style={{background:dark?"#2C1810":"#F5EDE6",border:"none",width:26,height:26,borderRadius:6,cursor:"pointer",color:dark?"#FDF6EC":"#2C1810",fontSize:16,fontWeight:700}}>−</button>
                <span style={{fontFamily:"Outfit",fontSize:13,fontWeight:600,color:dark?"#FDF6EC":"#2C1810",minWidth:16,textAlign:"center"}}>{item.qty}</span>
                <button onClick={()=>cart.add(item)} style={{background:"linear-gradient(135deg,#C0392B,#E8541A)",border:"none",width:26,height:26,borderRadius:6,cursor:"pointer",color:"#fff",fontSize:16,fontWeight:700}}>+</button>
              </div>
            </div>
          ))}
        </div>
        {cart.items.length>0&&(
          <div style={{padding:20,borderTop:`1px solid ${dark?"#3A1F0F":"#F0E6DA"}`}}>
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              <input value={promo} onChange={e=>setPromo(e.target.value)} placeholder="Promo code" style={{flex:1,padding:"8px 12px",borderRadius:8,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FDF6EC",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit",fontSize:13,outline:"none"}}/>
              <button onClick={()=>{if(promo.toUpperCase()==="GHANA10")setApplied(true)}} style={{background:"#2D6A4F",color:"#fff",border:"none",borderRadius:8,padding:"8px 14px",fontFamily:"Outfit",fontSize:13,cursor:"pointer"}}>Apply</button>
            </div>
            {applied&&<p style={{fontFamily:"Outfit",fontSize:12,color:"#2D6A4F",margin:"0 0 8px"}}>✓ 10% discount applied!</p>}
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontFamily:"Outfit",fontSize:13,color:dark?"#BBA090":"#8B6355"}}>Subtotal</span>
              <span style={{fontFamily:"Outfit",fontSize:13,color:dark?"#FDF6EC":"#2C1810"}}>GH₵{cart.total}</span>
            </div>
            {applied&&<div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontFamily:"Outfit",fontSize:13,color:"#2D6A4F"}}>Discount</span>
              <span style={{fontFamily:"Outfit",fontSize:13,color:"#2D6A4F"}}>−GH₵{discount.toFixed(0)}</span>
            </div>}
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:20,paddingTop:10,borderTop:`1px solid ${dark?"#3A1F0F":"#F0E6DA"}`}}>
              <span style={{fontFamily:"Playfair Display",fontSize:17,fontWeight:700,color:dark?"#FDF6EC":"#2C1810"}}>Total</span>
              <span style={{fontFamily:"Playfair Display",fontSize:17,fontWeight:700,color:"#C0392B"}}>GH₵{(cart.total-discount).toFixed(0)}</span>
            </div>
            <button onClick={onCheckout} style={{width:"100%",background:"linear-gradient(135deg,#C0392B,#E8541A)",color:"#fff",border:"none",borderRadius:10,padding:"14px 0",fontFamily:"Outfit",fontSize:15,fontWeight:700,cursor:"pointer",letterSpacing:0.5}}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── DISH MODAL ─── */
const DishModal = ({dish,onClose,onAdd,dark,reviews,onSubmit}) => (
  <div style={{position:"fixed",inset:0,zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.7)",backdropFilter:"blur(6px)"}}/>
    <div style={{position:"relative",background:dark?"#1A0D06":"#FFF",borderRadius:20,maxWidth:560,width:"100%",maxHeight:"85vh",overflowY:"auto",boxShadow:"0 30px 80px rgba(0,0,0,0.4)"}}>
      <div style={{background:dark?"#2C1810":"#FDF0E0",padding:"48px 32px",textAlign:"center",fontSize:90,borderRadius:"20px 20px 0 0"}}>
        {dish.img}
        <div style={{position:"absolute",top:16,right:16}}><button onClick={onClose} style={{background:"rgba(0,0,0,0.4)",border:"none",color:"#fff",width:32,height:32,borderRadius:50,cursor:"pointer",fontSize:16}}>✕</button></div>
      </div>
      <div style={{padding:"28px 32px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
          <h2 style={{fontFamily:"Playfair Display",fontSize:26,fontWeight:800,color:dark?"#FDF6EC":"#2C1810",margin:0}}>{dish.name}</h2>
          <span style={{fontFamily:"Outfit",fontSize:22,fontWeight:700,color:"#C0392B"}}>GH₵{dish.price}</span>
        </div>
        <Stars rating={dish.rating}/><span style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#8B6355",marginLeft:6}}>({dish.reviews} reviews)</span>
        <p style={{fontFamily:"Outfit",fontSize:14,color:dark?"#BBA090":"#6B4226",lineHeight:1.7,margin:"16px 0"}}>{dish.desc}</p>
        <div style={{background:dark?"#2C1810":"#FDF6EC",borderRadius:12,padding:16,marginBottom:16}}>
          <h4 style={{fontFamily:"Outfit",fontWeight:700,fontSize:13,color:dark?"#D4A017":"#8B4513",margin:"0 0 8px",textTransform:"uppercase",letterSpacing:1}}>Ingredients</h4>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {dish.ingredients.map(i=><span key={i} style={{background:dark?"#3A1F0F":"#F0E6DA",color:dark?"#FDF6EC":"#4A1C0A",fontSize:12,padding:"3px 10px",borderRadius:20,fontFamily:"Outfit"}}>{i}</span>)}
          </div>
        </div>
        <div style={{background:dark?"#1B2F1E":"#F0FFF4",border:`1px solid ${dark?"#2D6A4F":"#A9DFBF"}`,borderRadius:12,padding:14,marginBottom:20}}>
          <h4 style={{fontFamily:"Outfit",fontWeight:700,fontSize:12,color:"#2D6A4F",margin:"0 0 4px",textTransform:"uppercase",letterSpacing:1}}>👨‍🍳 Chef's Note</h4>
          <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#A9DFBF":"#1B5E35",margin:0,lineHeight:1.6,fontStyle:"italic"}}>{dish.note}</p>
        </div>
        <DishReviewSection dish={dish} reviews={reviews[dish.id]||[]} onSubmit={onSubmit} dark={dark} />
        <button onClick={()=>{onAdd(dish);onClose();}} style={{width:"100%",background:"linear-gradient(135deg,#C0392B,#E8541A)",color:"#fff",border:"none",borderRadius:12,padding:"14px 0",fontFamily:"Outfit",fontSize:16,fontWeight:700,cursor:"pointer"}}>
          Add to Cart — GH₵{dish.price}
        </button>
      </div>
    </div>
  </div>
);

const CheckoutModal = ({cart,onClose,onConfirm,dark}) => {
  const [details,setDetails]=useState({name:"",email:"",phone:"",address:"",method:"Delivery",notes:""});
  const subtotal = cart.total;
  const tax = parseFloat((subtotal * 0.07).toFixed(2));
  const total = (subtotal + tax).toFixed(0);
  const canSubmit = details.name && details.email && details.phone;
  return (
    <div style={{position:"fixed",inset:0,zIndex:1100,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div onClick={onClose} style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.75)"}} />
      <div style={{position:"relative",background:dark?"#1A0D06":"#FFF",borderRadius:24,width:"100%",maxWidth:560,maxHeight:"90vh",overflowY:"auto",padding:32,boxShadow:"0 30px 80px rgba(0,0,0,0.45)"}}>
        <button onClick={onClose} style={{position:"absolute",top:18,right:18,background:"none",border:"none",color:dark?"#FDF6EC":"#2C1810",fontSize:22,cursor:"pointer"}}>✕</button>
        <h2 style={{fontFamily:"Playfair Display",fontSize:28,color:dark?"#FDF6EC":"#2C1810",marginBottom:12}}>Finalize Your Order</h2>
        <p style={{fontFamily:"Outfit",fontSize:14,color:dark?"#BBA090":"#6B4226",marginBottom:20}}>Review your order details, select pickup or delivery, and confirm your purchase.</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}>
          {cart.items.map(item=>(
            <div key={item.id} style={{background:dark?"#2C1810":"#F9F5EF",borderRadius:16,padding:16}}>
              <p style={{fontFamily:"Outfit",fontWeight:700,fontSize:14,color:dark?"#FDF6EC":"#2C1810",margin:0}}>{item.name}</p>
              <p style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#8B6355",margin:"6px 0 0"}}>{item.qty} × GH₵{item.price}</p>
            </div>
          ))}
        </div>
        <div style={{background:dark?"#2C1810":"#F3F0E8",borderRadius:16,padding:18,marginBottom:24}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{fontFamily:"Outfit",color:dark?"#BBA090":"#6B4226"}}>Subtotal</span><span style={{fontFamily:"Outfit",fontWeight:700,color:dark?"#FDF6EC":"#2C1810"}}>GH₵{subtotal}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><span style={{fontFamily:"Outfit",color:dark?"#BBA090":"#6B4226"}}>Tax</span><span style={{fontFamily:"Outfit",fontWeight:700,color:dark?"#FDF6EC":"#2C1810"}}>GH₵{tax}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",borderTop:`1px solid ${dark?"#3A1F0F":"#E8D0BE"}`,paddingTop:10}}><span style={{fontFamily:"Playfair Display",fontSize:16,color:dark?"#FDF6EC":"#2C1810"}}>Total</span><span style={{fontFamily:"Playfair Display",fontSize:16,color:"#C0392B"}}>GH₵{total}</span></div>
        </div>
        <div style={{display:"grid",gap:12,marginBottom:20}}>
          <input value={details.name} onChange={e=>setDetails({...details,name:e.target.value})} placeholder="Name" style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FDF6EC",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}/>
          <input value={details.email} onChange={e=>setDetails({...details,email:e.target.value})} placeholder="Email" type="email" style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FDF6EC",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}/>
          <input value={details.phone} onChange={e=>setDetails({...details,phone:e.target.value})} placeholder="Phone" style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FDF6EC",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}/>
          <input value={details.address} onChange={e=>setDetails({...details,address:e.target.value})} placeholder="Delivery address" style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FDF6EC",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}/>
          <select value={details.method} onChange={e=>setDetails({...details,method:e.target.value})} style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FDF6EC",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}>
            <option>Delivery</option>
            <option>Pickup</option>
            <option>Dine-in</option>
          </select>
          <textarea value={details.notes} onChange={e=>setDetails({...details,notes:e.target.value})} placeholder="Special requests" rows={3} style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FDF6EC",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}/>
        </div>
        <button disabled={!canSubmit} onClick={()=>onConfirm(details)} style={{width:"100%",background:canSubmit?"linear-gradient(135deg,#C0392B,#E8541A)":"#888",color:"#fff",border:"none",borderRadius:14,padding:"14px 0",fontFamily:"Outfit",fontSize:15,fontWeight:700,cursor:canSubmit?"pointer":"not-allowed"}}>
          Confirm Order
        </button>
      </div>
    </div>
  );
};

const OrderHistory = ({orders,dark,onBrowse}) => (
  <div style={{padding:"40px 32px",maxWidth:1200,margin:"0 auto"}}>
    <p style={{fontFamily:"Outfit",fontSize:12,letterSpacing:3,textTransform:"uppercase",color:"#C0392B",marginBottom:4}}>ORDER HISTORY</p>
    <h1 style={{fontFamily:"Playfair Display",fontSize:"clamp(26px,4vw,42px)",fontWeight:900,color:dark?"#FDF6EC":"#2C1810",marginBottom:28}}>Previous Orders</h1>
    {orders.length === 0 ? (
      <div style={{background:dark?"#1A0D06":"#FFF8F0",border:`1px solid ${dark?"#3A1F0F":"#F0E6DA"}`,borderRadius:24,padding:44,textAlign:"center"}}>
        <p style={{fontFamily:"Outfit",fontSize:18,color:dark?"#BBA090":"#8B6355",marginBottom:16}}>No orders yet.</p>
        <p style={{fontFamily:"Outfit",fontSize:14,color:dark?"#BBA090":"#8B6355",lineHeight:1.8,marginBottom:24}}>Confirm your first order to see it listed here.</p>
        <button onClick={onBrowse} style={{background:"linear-gradient(135deg,#C0392B,#E8541A)",color:"#fff",border:"none",borderRadius:14,padding:"14px 28px",fontFamily:"Outfit",fontSize:14,fontWeight:700,cursor:"pointer"}}>Browse Menu →</button>
      </div>
    ) : (
      <div style={{display:"grid",gap:20}}>
        {orders.map(order=> (
          <div key={order.id} style={{background:dark?"#1A0D06":"#FFF",border:`1px solid ${dark?"#3A1F0F":"#F0E6DA"}`,borderRadius:24,padding:28}}>
            <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:16}}>
              <div>
                <p style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#8B6355",textTransform:"uppercase",letterSpacing:1,marginBottom:8}}>Order Placed</p>
                <p style={{fontFamily:"Playfair Display",fontSize:18,fontWeight:700,color:dark?"#FDF6EC":"#2C1810",margin:0}}>{new Date(order.placedAt).toLocaleString()}</p>
              </div>
              <div style={{textAlign:"right"}}>
                <p style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#8B6355",textTransform:"uppercase",letterSpacing:1,marginBottom:8}}>Total</p>
                <p style={{fontFamily:"Playfair Display",fontSize:20,fontWeight:700,color:"#C0392B",margin:0}}>GH₵{order.total.toFixed(2)}</p>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:20}}>
              <div>
                <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#FDF6EC":"#2C1810",marginBottom:8,fontWeight:700}}>Delivery</p>
                <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#BBA090":"#6B4226",margin:0}}>{order.details.method}</p>
                <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#BBA090":"#6B4226",margin:0}}>{order.details.address || "Pickup / Dine-in"}</p>
              </div>
              <div>
                <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#FDF6EC":"#2C1810",marginBottom:8,fontWeight:700}}>Contact</p>
                <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#BBA090":"#6B4226",margin:0}}>{order.details.name}</p>
                <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#BBA090":"#6B4226",margin:0}}>{order.details.email}</p>
                <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#BBA090":"#6B4226",margin:0}}>{order.details.phone}</p>
              </div>
            </div>
            <div style={{display:"grid",gap:12}}>
              {order.items.map(item=> (
                <div key={item.id} style={{display:"flex",justifyContent:"space-between",gap:10,alignItems:"center",padding:"12px 16px",background:dark?"#151006":"#F8F2E8",borderRadius:14}}>
                  <div>
                    <p style={{fontFamily:"Outfit",fontSize:14,fontWeight:700,color:dark?"#FDF6EC":"#2C1810",margin:0}}>{item.name}</p>
                    <p style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#6B4226",margin:0}}>Qty {item.qty} • GH₵{item.price}</p>
                  </div>
                  <p style={{fontFamily:"Outfit",fontSize:14,fontWeight:700,color:dark?"#FDF6EC":"#2C1810",margin:0}}>GH₵{(item.price*item.qty).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

const DishReviewSection = ({dish,reviews,onSubmit,dark}) => {
  const [rating,setRating]=useState(5);
  const [name,setName]=useState("");
  const [comment,setComment]=useState("");
  const avgRating = reviews.length ? (reviews.reduce((sum,r)=>sum+r.rating,0) / reviews.length).toFixed(1) : dish.rating;
  const addReview = ()=>{
    if(!name.trim()||!comment.trim()) return;
    onSubmit({dishId:dish.id,name:name.trim(),rating:Number(rating),comment:comment.trim()});
    setName(""); setComment(""); setRating(5);
  };
  return (
    <div style={{background:dark?"#1B2F1E":"#F0FFF4",border:`1px solid ${dark?"#2D6A4F":"#A9DFBF"}`,borderRadius:16,padding:18,marginBottom:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <div>
          <h4 style={{fontFamily:"Playfair Display",fontSize:18,color:dark?"#FDF6EC":"#2C1810",margin:0}}>Reviews</h4>
          <p style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#1B5E35",margin:0}}>{reviews.length} entries • average {avgRating} stars</p>
        </div>
        <span style={{fontFamily:"Playfair Display",fontSize:20,color:"#D4A017"}}>{avgRating}</span>
      </div>
      <div style={{display:"grid",gap:10,marginBottom:16}}>
        {reviews.slice(0,3).map((rev,index)=>(
          <div key={index} style={{background:dark?"#2C1810":"#FFF",borderRadius:14,padding:14}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <span style={{fontFamily:"Outfit",fontWeight:700,color:dark?"#FDF6EC":"#2C1810"}}>{rev.name}</span>
              <span style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#6B4226"}}>{"★".repeat(rev.rating)}{"☆".repeat(5-rev.rating)}</span>
            </div>
            <p style={{fontFamily:"Outfit",fontSize:13,color:dark?"#BBA090":"#6B4226",margin:0,lineHeight:1.6}}>{rev.comment}</p>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gap:10}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FFF",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}/>
          <select value={rating} onChange={e=>setRating(e.target.value)} style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FFF",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}>
            {[5,4,3,2,1].map(n=> <option key={n} value={n}>{n} stars</option>)}
          </select>
        </div>
        <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Share your experience" rows={3} style={{padding:12,borderRadius:12,border:`1px solid ${dark?"#3A1F0F":"#D5B8A8"}`,background:dark?"#2C1810":"#FFF",color:dark?"#FDF6EC":"#2C1810",fontFamily:"Outfit"}}/>
        <button onClick={addReview} style={{width:"fit-content",background:"#D4A017",color:dark?"#2C1810":"#2C1810",border:"none",borderRadius:12,padding:"10px 20px",fontFamily:"Outfit",fontWeight:700,cursor:"pointer"}}>Submit Review</button>
      </div>
    </div>
  );
};

/* ─── GHANA MAP ─── */
const GhanaMap = ({dark}) => {
  const [active,setActive]=useState(null);
  return (
    <div style={{textAlign:"center"}}>
      <h2 style={{fontFamily:"Playfair Display",fontSize:32,fontWeight:800,color:dark?"#FDF6EC":"#2C1810",marginBottom:8}}>Explore by Region</h2>
      <p style={{fontFamily:"Outfit",color:dark?"#BBA090":"#8B6355",marginBottom:32,fontSize:15}}>Click a region to discover local dishes from across Ghana</p>
      <div style={{display:"inline-block",position:"relative",width:260,height:340}}>
        {/* Simplified Ghana silhouette */}
        <svg viewBox="0 0 260 340" width="260" height="340">
          <path d="M80,20 Q130,10 180,25 L210,60 Q230,90 220,130 L215,180 Q210,220 200,250 L170,300 Q140,330 130,335 Q120,330 90,300 L60,250 Q50,220 45,180 L40,130 Q30,90 50,60 Z" fill={dark?"#2C1810":"#F5DEB3"} stroke={dark?"#D4A017":"#8B4513"} strokeWidth="2"/>
          {REGIONS.map(r=>(
            <g key={r.name} onClick={()=>setActive(active?.name===r.name?null:r)} style={{cursor:"pointer"}}>
              <circle cx={r.x*2.6} cy={r.y*3.4} r={active?.name===r.name?12:8} fill={active?.name===r.name?"#C0392B":"#D4A017"} stroke="#fff" strokeWidth="2" style={{transition:"all 0.2s"}}/>
              <text x={r.x*2.6} y={r.y*3.4+18} textAnchor="middle" fontSize="8" fill={dark?"#FDF6EC":"#2C1810"} fontFamily="Outfit" fontWeight="600">{r.name.split(" ")[0]}</text>
            </g>
          ))}
        </svg>
      </div>
      {active&&(
        <div style={{marginTop:20,background:dark?"#1E110A":"#FFF8F0",border:`2px solid #C0392B`,borderRadius:16,padding:20,maxWidth:360,margin:"20px auto 0",textAlign:"left"}}>
          <h3 style={{fontFamily:"Playfair Display",fontSize:18,color:"#C0392B",margin:"0 0 8px"}}>{active.name}</h3>
          <p style={{fontFamily:"Outfit",fontSize:12,color:dark?"#BBA090":"#8B6355",margin:"0 0 12px"}}>Local specialties from this region:</p>
          {active.dishes.map(d=><div key={d} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <span style={{color:"#D4A017"}}>◆</span>
            <span style={{fontFamily:"Outfit",fontSize:14,color:dark?"#FDF6EC":"#2C1810",fontWeight:500}}>{d}</span>
          </div>)}
        </div>
      )}
    </div>
  );
};

/* ─── NEWSLETTER ─── */
const Newsletter = () => {
  const [email,setEmail]=useState(""); const [done,setDone]=useState(false);
  return (
    <div style={{background:"linear-gradient(135deg,#7B1C0E,#C0392B,#E8541A)",borderRadius:20,padding:"48px 40px",textAlign:"center",margin:"0 0 60px"}}>
      <h2 style={{fontFamily:"Playfair Display",fontSize:30,color:"#fff",margin:"0 0 8px"}}>Stay in the Loop 🍽️</h2>
      <p style={{fontFamily:"Outfit",color:"rgba(255,255,255,0.8)",marginBottom:28,fontSize:15}}>Get notified about new dishes, seasonal specials and exclusive promotions</p>
      {done?<p style={{fontFamily:"Outfit",color:"#D4A017",fontSize:16,fontWeight:600}}>🎉 You're subscribed! Welcome to the family.</p>:(
        <div style={{display:"flex",gap:10,maxWidth:420,margin:"0 auto",flexWrap:"wrap"}}>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address" style={{flex:1,padding:"12px 16px",borderRadius:10,border:"2px solid rgba(255,255,255,0.3)",background:"rgba(255,255,255,0.15)",color:"#fff",fontFamily:"Outfit",fontSize:14,outline:"none",minWidth:200}} />
          <button onClick={()=>email&&setDone(true)} style={{background:"#D4A017",color:"#2C1810",border:"none",borderRadius:10,padding:"12px 24px",fontFamily:"Outfit",fontSize:14,fontWeight:700,cursor:"pointer"}}>Subscribe</button>
        </div>
      )}
    </div>
  );
};

/* ─── MAIN APP ─── */
export default function App() {
  const [page,setPage]=useState("home");
  const [dark,setDark]=useState(()=>{
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("themeMode") === "dark";
  });
  const [cartOpen,setCartOpen]=useState(false);
  const [checkoutOpen,setCheckoutOpen]=useState(false);
  const [selectedDish,setSelectedDish]=useState(null);
  const [slide,setSlide]=useState(0);
  const [cuisineFilter,setCuisineFilter]=useState("All");
  const [categoryFilter,setCategoryFilter]=useState("All");
  const [searchTerm,setSearchTerm]=useState("");
  const [sortBy,setSortBy]=useState("None");
  const [showFavorites,setShowFavorites]=useState(false);
  const [favorites,setFavorites]=useState(()=>{
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem("favoriteDishIds");
    return saved ? JSON.parse(saved) : [];
  });
  const [recentlyViewed,setRecentlyViewed]=useState(()=>{
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem("recentlyViewedDishIds");
    return saved ? JSON.parse(saved) : [];
  });
  const [reviews,setReviews]=useState(()=>{
    if (typeof window === "undefined") return INITIAL_REVIEWS;
    const saved = window.localStorage.getItem("dishReviews");
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });
  const [reservationData,setReservationData]=useState({name:"",email:"",phone:"",date:"",time:"",guests:"2",message:""});
  const [reservationConfirmed,setReservationConfirmed]=useState(false);
  const [orderHistory,setOrderHistory]=useState(()=>{
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem("orderHistory");
    return saved ? JSON.parse(saved) : [];
  });
  const [toast,setToast]=useState(null);
  const [lang,setLang]=useState(()=>{
    if (typeof window === "undefined") return "EN";
    return window.localStorage.getItem("preferredLang") || "EN";
  });
  const cart=useCart();

  /* Auto-advance hero */
  useEffect(()=>{
    const t=setInterval(()=>setSlide(s=>(s+1)%HERO_SLIDES.length),4000);
    return()=>clearInterval(t);
  },[]);

  useEffect(()=>{
    if (typeof window !== "undefined") {
      window.localStorage.setItem("favoriteDishIds", JSON.stringify(favorites));
    }
  },[favorites]);

  useEffect(()=>{
    if (typeof window !== "undefined") {
      window.localStorage.setItem("themeMode", dark ? "dark" : "light");
    }
  },[dark]);

  useEffect(()=>{
    if (typeof window !== "undefined") {
      window.localStorage.setItem("preferredLang", lang);
    }
  },[lang]);

  useEffect(()=>{
    if (typeof window !== "undefined") {
      window.localStorage.setItem("recentlyViewedDishIds", JSON.stringify(recentlyViewed));
    }
  },[recentlyViewed]);

  useEffect(()=>{
    if (typeof window !== "undefined") {
      window.localStorage.setItem("dishReviews", JSON.stringify(reviews));
    }
  },[reviews]);

  useEffect(()=>{
    if (typeof window !== "undefined") {
      window.localStorage.setItem("orderHistory", JSON.stringify(orderHistory));
    }
  },[orderHistory]);

  const showToast=(msg)=>{setToast(msg);setTimeout(()=>setToast(null),2200)};
  const addToCart=(dish)=>{cart.add(dish);showToast(`${dish.name} added!`)};
  const addRecentlyViewed=(dish)=>{
    setRecentlyViewed(current=>{
      const next=[dish.id,...current.filter(id=>id!==dish.id)];
      return next.slice(0,6);
    });
  };
  const viewDish=(dish)=>{
    setSelectedDish(dish);
    addRecentlyViewed(dish);
  };
  const toggleFavorite=(dish)=>{
    setFavorites(current=>{
      const isFavorite = current.includes(dish.id);
      const next = isFavorite ? current.filter(id=>id!==dish.id) : [...current,dish.id];
      showToast(isFavorite ? `${dish.name} removed from favorites` : `${dish.name} added to favorites`);
      return next;
    });
  };
  const submitReview=({dishId,name,rating,comment})=>{
    setReviews(current=>{
      const existing = current[dishId]||[];
      return {...current,[dishId]:[{name,rating,comment},...existing]};
    });
    showToast("Review submitted!");
  };
  const handleCheckout=(info)=>{
    const order = {
      id: Date.now(),
      placedAt: new Date().toISOString(),
      items: cart.items,
      subtotal: cart.total,
      tax: parseFloat((cart.total * 0.07).toFixed(2)),
      total: parseFloat((cart.total * 1.07).toFixed(2)),
      details: info,
    };
    setOrderHistory(prev=>[order,...prev]);
    cart.clear();
    setCheckoutOpen(false);
    showToast(`Order confirmed! We'll email you at ${info.email}`);
  };
  const handleReservationSubmit=()=>{
    setReservationConfirmed(true);
    showToast("Reservation request received! We'll get back to you soon.");
  };

  const bg=dark?"#100600":"#FDF6EC";
  const cardBg=dark?"#1A0D06":"#FFF";
  const text=dark?"#FDF6EC":"#2C1810";
  const muted=dark?"#BBA090":"#8B6355";
  const border=dark?"#3A1F0F":"#F0E6DA";

  const filtered=DISHES.filter(d=>
    (cuisineFilter==="All"||d.cuisine===cuisineFilter)&&
    (categoryFilter==="All"||d.category===categoryFilter)&&
    (searchTerm.trim()===""||d.name.toLowerCase().includes(searchTerm.toLowerCase())||d.desc.toLowerCase().includes(searchTerm.toLowerCase())||d.ingredients.join(" ").toLowerCase().includes(searchTerm.toLowerCase()))&&
    (!showFavorites||favorites.includes(d.id))
  );
  const sorted = [...filtered];
  if(sortBy==="Price: Low to High") sorted.sort((a,b)=>a.price-b.price);
  if(sortBy==="Price: High to Low") sorted.sort((a,b)=>b.price-a.price);
  if(sortBy==="Rating") sorted.sort((a,b)=>b.rating-a.rating);
  const favoriteDishes = DISHES.filter(d=>favorites.includes(d.id));
  const recentlyViewedDishes = recentlyViewed.map(id=>DISHES.find(d=>d.id===id)).filter(Boolean);

  const CUISINES=["All","Ghanaian","Continental","Fusion"];
  const CATEGORIES=["All","Appetizers","Main Course","Desserts","Beverages"];

  const navItems=[
    {id:"home",label:lang==="EN"?"Home":"Fie"},
    {id:"menu",label:lang==="EN"?"Menu":"Aduan"},
    {id:"favorites",label:lang==="EN"?"Favorites":"Nkwa Dɔ"},
    {id:"orders",label:lang==="EN"?`Orders (${orderHistory.length})`:`Mmɔnsa (${orderHistory.length})`},
    {id:"specials",label:lang==="EN"?"Chef's Specials":"Ɔhemfo Aduan"},
    {id:"map",label:lang==="EN"?"Dish Map":"Asase Map"},
    {id:"about",label:lang==="EN"?"About":"Ho Fa"},
  ];

  return (
    <div style={{minHeight:"100vh",background:bg,fontFamily:"Outfit",transition:"background 0.3s,color 0.3s"}}>
      <FontLoader/>

      {/* ── TOAST ── */}
      {toast&&<div style={{position:"fixed",bottom:30,left:"50%",transform:"translateX(-50%)",background:"#2D6A4F",color:"#fff",padding:"12px 24px",borderRadius:50,fontFamily:"Outfit",fontSize:14,fontWeight:600,zIndex:2000,boxShadow:"0 8px 24px rgba(0,0,0,0.3)",animation:"fadeIn 0.2s ease",whiteSpace:"nowrap"}}>
        ✓ {toast}
        <style>{`@keyframes fadeIn{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`}</style>
      </div>}

      {/* ── NAV ── */}
      <nav style={{position:"sticky",top:0,zIndex:500,background:dark?"rgba(16,6,0,0.96)":"rgba(253,246,236,0.96)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${border}`,padding:"0 32px",display:"flex",alignItems:"center",gap:24,height:64}}>
        <div onClick={()=>setPage("home")} style={{cursor:"pointer",display:"flex",alignItems:"center",gap:8,marginRight:8}}>
          <span style={{fontSize:26}}>🍛</span>
          <span style={{fontFamily:"Playfair Display",fontSize:19,fontWeight:800,color:"#C0392B",letterSpacing:-0.3}}>Taste of Ghana</span>
        </div>
        <div style={{display:"flex",gap:4,flex:1,flexWrap:"wrap"}}>
          {navItems.map(n=>(
            <button key={n.id} onClick={()=>setPage(n.id)} style={{
              background:page===n.id?"#C0392B":"none",color:page===n.id?"#fff":muted,
              border:"none",padding:"6px 14px",borderRadius:20,fontFamily:"Outfit",fontSize:13,fontWeight:500,cursor:"pointer",transition:"all 0.2s"
            }}>{n.label}{n.id==="favorites"?` (${favorites.length})`:''}</button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <button onClick={()=>setLang(l=>l==="EN"?"TW":"EN")} style={{background:dark?"#2C1810":"#F0E6DA",border:"none",padding:"5px 11px",borderRadius:20,fontFamily:"Outfit",fontSize:12,fontWeight:600,color:dark?"#D4A017":"#8B4513",cursor:"pointer"}}>{lang}</button>
          <button onClick={()=>setDark(d=>!d)} style={{background:dark?"#2C1810":"#F0E6DA",border:"none",width:36,height:36,borderRadius:50,fontSize:16,cursor:"pointer"}}>{dark?"☀️":"🌙"}</button>
          <button onClick={()=>setCartOpen(true)} style={{background:"linear-gradient(135deg,#C0392B,#E8541A)",border:"none",borderRadius:20,padding:"8px 16px",color:"#fff",fontFamily:"Outfit",fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}>
            🛒 <span>{cart.count>0?`(${cart.count})`:"Cart"}</span>
          </button>
        </div>
      </nav>

      {/* ── CART SIDEBAR ── */}
{cartOpen&&<CartSidebar cart={cart} onClose={()=>setCartOpen(false)} onCheckout={()=>setCheckoutOpen(true)} dark={dark}/>} 
      {checkoutOpen&&<CheckoutModal cart={cart} onClose={()=>setCheckoutOpen(false)} onConfirm={handleCheckout} dark={dark}/>} 
      {selectedDish&&<DishModal dish={selectedDish} onClose={()=>setSelectedDish(null)} onAdd={addToCart} dark={dark} reviews={reviews} onSubmit={submitReview}/>}

      {/* ════════════════ HOME PAGE ════════════════ */}
      {page==="home"&&<div>
        {/* HERO SLIDER */}
        <div style={{height:520,position:"relative",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center"}}>
          {HERO_SLIDES.map((s,i)=>(
            <div key={i} style={{
              position:"absolute",inset:0,background:s.bg,display:"flex",alignItems:"center",justifyContent:"center",
              opacity:slide===i?1:0,transition:"opacity 1s ease"
            }}>
              <div style={{textAlign:"center",padding:"0 24px"}}>
                <div style={{fontSize:90,marginBottom:12,filter:"drop-shadow(0 8px 20px rgba(0,0,0,0.3))"}}>{s.emoji}</div>
                <div style={{display:"inline-block",background:"rgba(255,255,255,0.15)",backdropFilter:"blur(4px)",borderRadius:20,padding:"4px 16px",fontFamily:"Outfit",fontSize:12,color:"rgba(255,255,255,0.9)",marginBottom:12,letterSpacing:1,textTransform:"uppercase"}}>{s.tag}</div>
                <h1 style={{fontFamily:"Playfair Display",fontSize:"clamp(28px,5vw,54px)",fontWeight:900,color:"#fff",textShadow:"0 4px 20px rgba(0,0,0,0.4)",margin:"0 0 8px",lineHeight:1.1}}>{s.dish}</h1>
                <p style={{fontFamily:"Outfit",fontSize:18,color:"rgba(255,255,255,0.85)",marginBottom:28}}>{s.subtitle}</p>
                <button onClick={()=>setPage("menu")} style={{background:"#D4A017",color:"#2C1810",border:"none",borderRadius:50,padding:"14px 36px",fontFamily:"Outfit",fontSize:16,fontWeight:800,cursor:"pointer",letterSpacing:0.5}}>Explore Menu →</button>
              </div>
            </div>
          ))}
          {/* Dots */}
          <div style={{position:"absolute",bottom:20,display:"flex",gap:8}}>
            {HERO_SLIDES.map((_,i)=><button key={i} onClick={()=>setSlide(i)} style={{width:slide===i?28:8,height:8,borderRadius:50,background:slide===i?"#D4A017":"rgba(255,255,255,0.4)",border:"none",cursor:"pointer",transition:"all 0.3s"}}/>)}
          </div>
        </div>

        {/* QUICK ACCESS */}
        <div style={{padding:"40px 32px",maxWidth:900,margin:"0 auto"}}>
          <div style={{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap"}}>
            {[{label:"🇬🇭 Ghanaian Dishes",filter:"Ghanaian"},{label:"🌍 Continental Dishes",filter:"Continental"},{label:"✨ Chef's Specials",page:"specials"}].map(b=>(
              <button key={b.label} onClick={()=>{if(b.page)setPage(b.page);else{setCuisineFilter(b.filter);setPage("menu");}}} style={{
                background:dark?"#2C1810":"#FFF",border:`2px solid ${dark?"#3A1F0F":"#E8D0BE"}`,borderRadius:50,padding:"14px 28px",fontFamily:"Outfit",fontSize:15,fontWeight:600,color:dark?"#FDF6EC":"#2C1810",cursor:"pointer",
                boxShadow:"0 4px 12px rgba(0,0,0,0.06)",transition:"all 0.2s"
              }} onMouseEnter={e=>{e.currentTarget.style.borderColor="#C0392B";e.currentTarget.style.color="#C0392B"}} onMouseLeave={e=>{e.currentTarget.style.borderColor=dark?"#3A1F0F":"#E8D0BE";e.currentTarget.style.color=dark?"#FDF6EC":"#2C1810"}}>
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* ABOUT STRIP */}
        <div style={{background:dark?"#1A0D06":"#2C1810",padding:"60px 40px",textAlign:"center"}}>
          <div style={{maxWidth:700,margin:"0 auto"}}>
            <p style={{fontFamily:"Outfit",fontSize:12,letterSpacing:3,textTransform:"uppercase",color:"#D4A017",marginBottom:16}}>OUR STORY</p>
            <h2 style={{fontFamily:"Playfair Display",fontSize:"clamp(24px,4vw,40px)",fontWeight:800,color:"#FDF6EC",lineHeight:1.3,marginBottom:20}}>Where Ghanaian Soul Meets <em style={{color:"#D4A017"}}>Continental Craft</em></h2>
            <p style={{fontFamily:"Outfit",fontSize:16,color:"rgba(253,246,236,0.75)",lineHeight:1.8,marginBottom:28}}>Born in the heart of East Legon, Accra, Taste of Ghana celebrates the rich culinary heritage of our nation while embracing the world. Every dish tells a story — of grandmothers cooking over open fires, of traders crossing borders, of a new generation redefining Ghanaian cuisine.</p>
            <button onClick={()=>setPage("about")} style={{background:"none",border:"2px solid #D4A017",color:"#D4A017",borderRadius:50,padding:"12px 28px",fontFamily:"Outfit",fontSize:14,fontWeight:600,cursor:"pointer"}}>Learn Our Story</button>
          </div>
        </div>

        {/* FEATURED DISHES */}
        <div style={{padding:"60px 32px",maxWidth:1200,margin:"0 auto"}}>
          <p style={{fontFamily:"Outfit",fontSize:12,letterSpacing:3,textTransform:"uppercase",color:"#C0392B",marginBottom:8}}>FEATURED TODAY</p>
          <h2 style={{fontFamily:"Playfair Display",fontSize:32,fontWeight:800,color:text,marginBottom:32}}>Today's Highlights</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:20}}>
            {DISHES.filter(d=>["Jollof Rice","Waakye Continental Fusion","Grilled Salmon Fillet","Kelewele","Sobolo (Hibiscus)","Red Red Tacos"].includes(d.name)).map(d=>
              <DishCard key={d.id} dish={d} onAdd={addToCart} onView={viewDish} dark={dark} favorite={favorites.includes(d.id)} onToggleFavorite={toggleFavorite}/>
            )}
          </div>
        </div>

        {recentlyViewedDishes.length>0 && (
          <div style={{padding:"60px 32px",maxWidth:1200,margin:"0 auto"}}>
            <p style={{fontFamily:"Outfit",fontSize:12,letterSpacing:3,textTransform:"uppercase",color:"#D4A017",marginBottom:8}}>{lang==="EN"?"Recently Viewed":"Akyiri Hwɛ"}</p>
            <h2 style={{fontFamily:"Playfair Display",fontSize:32,fontWeight:800,color:text,marginBottom:24}}>{lang==="EN"?"Your Recent Picks":"Woakae Mmere"}</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:20}}>
              {recentlyViewedDishes.map(d=>
                <DishCard key={d.id} dish={d} onAdd={addToCart} onView={viewDish} dark={dark} favorite={favorites.includes(d.id)} onToggleFavorite={toggleFavorite}/>
              )}
            </div>
          </div>
        )}

        {/* STATS STRIP */}
        <div style={{background:"linear-gradient(90deg,#C0392B,#E8541A)",padding:"40px 32px"}}>
          <div style={{maxWidth:900,margin:"0 auto",display:"flex",justifyContent:"space-around",flexWrap:"wrap",gap:24}}>
            {[{n:"50+",l:"Authentic Dishes"},{n:"10K+",l:"Happy Customers"},{n:"3",l:"Cuisine Styles"},{n:"5★",l:"Google Rating"}].map(s=>(
              <div key={s.l} style={{textAlign:"center"}}>
                <div style={{fontFamily:"Playfair Display",fontSize:40,fontWeight:900,color:"#fff"}}>{s.n}</div>
                <div style={{fontFamily:"Outfit",fontSize:14,color:"rgba(255,255,255,0.8)"}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{padding:"60px 32px",maxWidth:900,margin:"0 auto"}}><Newsletter dark={dark}/></div>
      </div>}

      {/* ════════════════ MENU PAGE ════════════════ */}
      {page==="menu"&&<div style={{padding:"40px 32px",maxWidth:1200,margin:"0 auto"}}>
        <p style={{fontFamily:"Outfit",fontSize:12,letterSpacing:3,textTransform:"uppercase",color:"#C0392B",marginBottom:4}}>EXPLORE</p>
        <h1 style={{fontFamily:"Playfair Display",fontSize:"clamp(26px,4vw,42px)",fontWeight:900,color:text,marginBottom:28}}>Our Full Menu</h1>

        {/* Cuisine Tabs */}
        <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
          {CUISINES.map(c=><button key={c} onClick={()=>setCuisineFilter(c)} style={{
            background:cuisineFilter===c?"linear-gradient(135deg,#C0392B,#E8541A)":"none",
            color:cuisineFilter===c?"#fff":muted,border:`1.5px solid ${cuisineFilter===c?"transparent":border}`,
            borderRadius:50,padding:"8px 20px",fontFamily:"Outfit",fontSize:14,fontWeight:600,cursor:"pointer",transition:"all 0.2s"
          }}>{c}</button>)}
        </div>

        {/* Category Filters */}
        <div style={{display:"flex",gap:8,marginBottom:32,flexWrap:"wrap"}}>
          {CATEGORIES.map(c=><button key={c} onClick={()=>setCategoryFilter(c)} style={{
            background:categoryFilter===c?dark?"#2C1810":"#FFF8F0":"none",
            color:categoryFilter===c?"#C0392B":muted,
            border:`1px solid ${categoryFilter===c?"#C0392B":border}`,
            borderRadius:20,padding:"5px 14px",fontFamily:"Outfit",fontSize:12,fontWeight:500,cursor:"pointer",transition:"all 0.2s"
          }}>{c}</button>)}
        </div>

        <div style={{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center",marginBottom:22}}>
          <input value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder={lang==="EN"?"Search dishes, ingredients or flavors":"Search dishes, ingredients or flavors"} style={{flex:1,minWidth:220,padding:"12px 16px",borderRadius:12,border:`1px solid ${border}`,background:dark?"#1A0D06":"#FFF",color:text,fontFamily:"Outfit",fontSize:13,outline:"none"}} />
          <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{padding:"12px 16px",borderRadius:12,border:`1px solid ${border}`,background:dark?"#1A0D06":"#FFF",color:text,fontFamily:"Outfit",fontSize:13,cursor:"pointer"}}>
            <option value="None">Sort: Recommended</option>
            <option value="Price: Low to High">Price: Low to High</option>
            <option value="Price: High to Low">Price: High to Low</option>
            <option value="Rating">Rating</option>
          </select>
          <button onClick={()=>setShowFavorites(f=>!f)} style={{padding:"12px 18px",borderRadius:12,border:"none",background:showFavorites?"#D4A017":"#C0392B",color:"#fff",fontFamily:"Outfit",fontSize:13,fontWeight:700,cursor:"pointer"}}>{showFavorites?`Favorites (${favorites.length})`:`Show Favorites (${favorites.length})`}</button>
        </div>
        <p style={{fontFamily:"Outfit",fontSize:13,color:muted,marginBottom:24}}>{sorted.length} dishes found</p>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:20}}>
          {sorted.map(d=><DishCard key={d.id} dish={d} onAdd={addToCart} onView={viewDish} dark={dark} favorite={favorites.includes(d.id)} onToggleFavorite={toggleFavorite}/>)}
        </div>
      </div>}

      {/* ════════════════ FAVORITES PAGE ════════════════ */}
      {page==="favorites"&&<div style={{padding:"40px 32px",maxWidth:1200,margin:"0 auto"}}>
        <p style={{fontFamily:"Outfit",fontSize:12,letterSpacing:3,textTransform:"uppercase",color:"#C0392B",marginBottom:4}}>LOVED DISHES</p>
        <h1 style={{fontFamily:"Playfair Display",fontSize:"clamp(26px,4vw,42px)",fontWeight:900,color:text,marginBottom:28}}>Your Favorites</h1>
        {favoriteDishes.length===0 ? (
          <div style={{background:dark?"#1A0D06":"#FFF8F0",border:`1px solid ${border}`,borderRadius:24,padding:44,textAlign:"center"}}>
            <p style={{fontFamily:"Outfit",fontSize:18,color:muted,marginBottom:16}}>No favorites yet.</p>
            <p style={{fontFamily:"Outfit",fontSize:14,color:muted,lineHeight:1.8,marginBottom:24}}>Tap the star on any dish to save it here for easy browsing next time.</p>
            <button onClick={()=>setPage("menu")} style={{background:"linear-gradient(135deg,#C0392B,#E8541A)",color:"#fff",border:"none",borderRadius:14,padding:"14px 28px",fontFamily:"Outfit",fontSize:14,fontWeight:700,cursor:"pointer"}}>Browse Menu →</button>
          </div>
        ) : (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:20}}>
            {favoriteDishes.map(d=><DishCard key={d.id} dish={d} onAdd={addToCart} onView={viewDish} dark={dark} favorite={favorites.includes(d.id)} onToggleFavorite={toggleFavorite}/>)}
          </div>
        )}
      </div>}

      {/* ════════════════ ORDER HISTORY ════════════════ */}
      {page==="orders"&&<OrderHistory orders={orderHistory} dark={dark} onBrowse={()=>setPage("menu")}/>} 

      {/* ════════════════ CHEF'S SPECIALS ════════════════ */}
      {page==="specials"&&<div style={{padding:"40px 32px",maxWidth:1100,margin:"0 auto"}}>
        <div style={{background:"linear-gradient(135deg,#1B2F1E,#2D6A4F)",borderRadius:20,padding:"48px 40px",marginBottom:40,textAlign:"center"}}>
          <p style={{fontFamily:"Outfit",fontSize:12,letterSpacing:3,color:"#52B788",textTransform:"uppercase",marginBottom:8}}>LIMITED TIME</p>
          <h1 style={{fontFamily:"Playfair Display",fontSize:"clamp(26px,4vw,46px)",fontWeight:900,color:"#fff",marginBottom:12}}>Chef's Specials</h1>
          <p style={{fontFamily:"Outfit",fontSize:16,color:"rgba(255,255,255,0.75)",maxWidth:520,margin:"0 auto"}}>Seasonal creations and bold fusions crafted by our Executive Chef — available only while they last.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:24}}>
          {DISHES.filter(d=>["Chef's Pick","Fusion","Premium"].includes(d.tag)||["Waakye Continental Fusion","Red Red Tacos","Beef Tenderloin","Mango Sorbet","Grilled Salmon Fillet"].includes(d.name)).map(d=><DishCard key={d.id} dish={d} onAdd={addToCart} onView={viewDish} dark={dark} favorite={favorites.includes(d.id)} onToggleFavorite={toggleFavorite}/>)}
        </div>
      </div>}

      {/* ════════════════ MAP PAGE ════════════════ */}
      {page==="map"&&<div style={{padding:"60px 32px",maxWidth:800,margin:"0 auto"}}>
        <GhanaMap dark={dark}/>
      </div>}

      {/* ════════════════ ABOUT PAGE ════════════════ */}
      {page==="about"&&<div style={{maxWidth:900,margin:"0 auto",padding:"40px 32px"}}>
        <p style={{fontFamily:"Outfit",fontSize:12,letterSpacing:3,textTransform:"uppercase",color:"#C0392B",marginBottom:4}}>WHO WE ARE</p>
        <h1 style={{fontFamily:"Playfair Display",fontSize:"clamp(26px,4vw,46px)",fontWeight:900,color:text,marginBottom:24,lineHeight:1.2}}>The Story Behind <br/><em style={{color:"#D4A017"}}>Taste of Ghana</em></h1>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:32,marginBottom:48}}>
          <div>
            <p style={{fontFamily:"Outfit",fontSize:15,color:muted,lineHeight:1.9,marginBottom:16}}>We opened our doors in East Legon, Accra with a single mission: to honour Ghanaian culinary tradition while welcoming the world to our table. Our kitchen is a bridge — between grandmothers' recipes and executive chef innovation, between Accra street food and continental finesse.</p>
            <p style={{fontFamily:"Outfit",fontSize:15,color:muted,lineHeight:1.9}}>Every ingredient is locally sourced where possible, supporting Ghanaian farmers and communities. Every dish carries a story, a region, a memory.</p>
          </div>
          <div style={{background:dark?"#1A0D06":"#FFF8F0",borderRadius:16,padding:28,border:`1px solid ${border}`}}>
            <h3 style={{fontFamily:"Playfair Display",fontSize:20,color:text,marginBottom:16}}>Our Values</h3>
            {["Authenticity — honour the recipe","Community — support local farmers","Innovation — bold fusions, done right","Warmth — every guest is family"].map(v=><div key={v} style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:12}}>
              <span style={{color:"#D4A017",fontSize:14,marginTop:2}}>◆</span>
              <span style={{fontFamily:"Outfit",fontSize:14,color:muted,lineHeight:1.5}}>{v}</span>
            </div>)}
          </div>
        </div>

        {/* Contact Card */}
        <div style={{background:"linear-gradient(135deg,#7B1C0E,#C0392B)",borderRadius:20,padding:"40px 36px",color:"#fff",marginBottom:40}}>
          <h2 style={{fontFamily:"Playfair Display",fontSize:26,fontWeight:800,marginBottom:24}}>Visit or Contact Us</h2>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,flexWrap:"wrap"}}>
            <div>
              <p style={{fontFamily:"Outfit",fontWeight:700,fontSize:13,letterSpacing:1,textTransform:"uppercase",opacity:0.7,margin:"0 0 6px"}}>📍 Location</p>
              <p style={{fontFamily:"Outfit",fontSize:15,margin:0,lineHeight:1.6}}>East Legon, Accra<br/>Greater Accra Region, Ghana</p>
            </div>
            <div>
              <p style={{fontFamily:"Outfit",fontWeight:700,fontSize:13,letterSpacing:1,textTransform:"uppercase",opacity:0.7,margin:"0 0 6px"}}>📞 Phone</p>
              <p style={{fontFamily:"Outfit",fontSize:15,margin:0,lineHeight:1.6}}>0508 715 820</p>
            </div>
            <div>
              <p style={{fontFamily:"Outfit",fontWeight:700,fontSize:13,letterSpacing:1,textTransform:"uppercase",opacity:0.7,margin:"0 0 6px"}}>💬 WhatsApp Bookings</p>
              <p style={{fontFamily:"Outfit",fontSize:15,margin:0}}>0593 816 869</p>
            </div>
            <div>
              <p style={{fontFamily:"Outfit",fontWeight:700,fontSize:13,letterSpacing:1,textTransform:"uppercase",opacity:0.7,margin:"0 0 6px"}}>🕐 Hours</p>
              <p style={{fontFamily:"Outfit",fontSize:15,margin:0,lineHeight:1.6}}>Mon–Sat: 10am – 10pm<br/>Sunday: 12pm – 9pm</p>
            </div>
          </div>
        </div>

        {/* Reservation Form */}
        <div style={{background:dark?"#1A0D06":cardBg,border:`1px solid ${border}`,borderRadius:20,padding:"36px 32px"}}>
          <h2 style={{fontFamily:"Playfair Display",fontSize:24,color:text,marginBottom:20}}>Reserve a Table</h2>
          {reservationConfirmed ? (
            <div style={{background:dark?"#1B2F1E":"#F0FFF4",borderRadius:16,padding:24,textAlign:"center"}}>
              <h3 style={{fontFamily:"Playfair Display",fontSize:22,color:dark?"#FDF6EC":"#2C1810",marginBottom:10}}>Reservation Requested!</h3>
              <p style={{fontFamily:"Outfit",fontSize:14,color:dark?"#BBA090":"#1B5E35",lineHeight:1.8}}>Thanks for booking with Taste of Ghana. Our team will confirm your reservation shortly via email or WhatsApp.</p>
            </div>
          ) : (
            <>
              <div style={{display:"grid",gap:14,marginBottom:16}}>
                <input value={reservationData.name} onChange={e=>setReservationData(p=>({...p,name:e.target.value}))} placeholder="Your name" style={{display:"block",width:"100%",padding:"12px 16px",borderRadius:10,border:`1px solid ${border}`,background:dark?"#2C1810":"#FDF6EC",color:text,fontFamily:"Outfit",fontSize:14,outline:"none",boxSizing:"border-box"}}/>
                <input value={reservationData.email} onChange={e=>setReservationData(p=>({...p,email:e.target.value}))} placeholder="Your email" type="email" style={{display:"block",width:"100%",padding:"12px 16px",borderRadius:10,border:`1px solid ${border}`,background:dark?"#2C1810":"#FDF6EC",color:text,fontFamily:"Outfit",fontSize:14,outline:"none",boxSizing:"border-box"}}/>
                <input value={reservationData.phone} onChange={e=>setReservationData(p=>({...p,phone:e.target.value}))} placeholder="Phone / WhatsApp" type="text" style={{display:"block",width:"100%",padding:"12px 16px",borderRadius:10,border:`1px solid ${border}`,background:dark?"#2C1810":"#FDF6EC",color:text,fontFamily:"Outfit",fontSize:14,outline:"none",boxSizing:"border-box"}}/>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                  <input value={reservationData.date} onChange={e=>setReservationData(p=>({...p,date:e.target.value}))} placeholder="Date" type="date" style={{padding:"12px 16px",borderRadius:10,border:`1px solid ${border}`,background:dark?"#2C1810":"#FDF6EC",color:text,fontFamily:"Outfit",fontSize:14,outline:"none"}}/>
                  <input value={reservationData.time} onChange={e=>setReservationData(p=>({...p,time:e.target.value}))} placeholder="Time" type="time" style={{padding:"12px 16px",borderRadius:10,border:`1px solid ${border}`,background:dark?"#2C1810":"#FDF6EC",color:text,fontFamily:"Outfit",fontSize:14,outline:"none"}}/>
                </div>
                <select value={reservationData.guests} onChange={e=>setReservationData(p=>({...p,guests:e.target.value}))} style={{padding:"12px 16px",borderRadius:10,border:`1px solid ${border}`,background:dark?"#2C1810":"#FDF6EC",color:text,fontFamily:"Outfit",fontSize:14,outline:"none"}}>
                  {["1","2","3","4","5","6","8","10"].map(g=><option key={g} value={g}>{g} guests</option>)}
                </select>
                <textarea value={reservationData.message} onChange={e=>setReservationData(p=>({...p,message:e.target.value}))} placeholder="Special requests or seating preferences" rows={4} style={{display:"block",width:"100%",padding:"12px 16px",borderRadius:10,border:`1px solid ${border}`,background:dark?"#2C1810":"#FDF6EC",color:text,fontFamily:"Outfit",fontSize:14,outline:"none",resize:"vertical",boxSizing:"border-box"}}/>
              </div>
              <button onClick={handleReservationSubmit} style={{background:"linear-gradient(135deg,#C0392B,#E8541A)",color:"#fff",border:"none",borderRadius:10,padding:"13px 32px",fontFamily:"Outfit",fontSize:14,fontWeight:700,cursor:"pointer"}}>Request Reservation →</button>
            </>
          )}
        </div>
      </div>}

      {/* ── FOOTER ── */}
      <footer style={{background:dark?"#0A0300":"#2C1810",padding:"40px 32px",marginTop:60}}>
        <div style={{maxWidth:1000,margin:"0 auto",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:24}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <span style={{fontSize:22}}>🍛</span>
              <span style={{fontFamily:"Playfair Display",fontSize:18,fontWeight:800,color:"#D4A017"}}>Taste of Ghana</span>
            </div>
            <p style={{fontFamily:"Outfit",fontSize:13,color:"rgba(253,246,236,0.55)",maxWidth:220,lineHeight:1.6,margin:0}}>Celebrating Ghanaian culinary heritage in East Legon, Accra.</p>
          </div>
          <div>
            <p style={{fontFamily:"Outfit",fontWeight:700,fontSize:12,letterSpacing:1,textTransform:"uppercase",color:"#D4A017",marginBottom:12}}>Quick Links</p>
            {navItems.map(n=><p key={n.id} onClick={()=>setPage(n.id)} style={{fontFamily:"Outfit",fontSize:13,color:"rgba(253,246,236,0.6)",cursor:"pointer",marginBottom:6}}>{n.label}</p>)}
          </div>
          <div>
            <p style={{fontFamily:"Outfit",fontWeight:700,fontSize:12,letterSpacing:1,textTransform:"uppercase",color:"#D4A017",marginBottom:12}}>Connect</p>
            {["📘 Facebook","📸 Instagram","🐦 Twitter","▶️ YouTube"].map(s=><p key={s} style={{fontFamily:"Outfit",fontSize:13,color:"rgba(253,246,236,0.6)",marginBottom:6,cursor:"pointer"}}>{s}</p>)}
          </div>
        </div>
        <p style={{fontFamily:"Outfit",fontSize:12,color:"rgba(253,246,236,0.3)",textAlign:"center",marginTop:32,borderTop:"1px solid rgba(255,255,255,0.07)",paddingTop:20}}>© 2025 Taste of Ghana. East Legon, Accra. All rights reserved. 🇬🇭</p>
      </footer>
    </div>
  );
}
