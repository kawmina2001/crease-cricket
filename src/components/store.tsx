import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link, useHydrated, useLocation } from '@tanstack/react-router';
import { ArrowUpRight, Search, ShoppingBag, Menu, X, Plus, Minus, Trash2, Check, Truck, ShieldCheck, Sun, Moon, MessageCircle } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import { addCartItem, cartSubtotal, money, products, type CartItem, type Product } from '@/data/cricket';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
const StoreContext=createContext<{items:CartItem[];add:(id:string,size:string,q?:number)=>void;change:(id:string,size:string,q:number)=>void;clear:()=>void}>({items:[],add:()=>{},change:()=>{},clear:()=>{}});
export const useStore=()=>useContext(StoreContext);
export function StoreProvider({children}:{children:ReactNode}) {
 const [items,setItems]=useState<CartItem[]>([]); const [loaded,setLoaded]=useState(false);
 useEffect(()=>{try { const raw:unknown=JSON.parse(localStorage.getItem('crease-demo-cart')??'[]'); if(Array.isArray(raw)) setItems(raw.filter((i):i is CartItem=>!!i&&typeof i.id==='string'&&typeof i.size==='string'&&Number.isInteger(i.quantity)&&i.quantity>0&&products.some(p=>p.id===i.id&&p.stock))); }catch{} setLoaded(true);},[]);
 useEffect(()=>{if(loaded)try{localStorage.setItem('crease-demo-cart',JSON.stringify(items));}catch{}},[items,loaded]);
 return <StoreContext.Provider value={{items,add:(id,size,q=1)=>{setItems(i=>addCartItem(i,id,size,q));toast.success('Added to your kit bag');},change:(id,size,q)=>setItems(i=>i.flatMap(x=>x.id===id&&x.size===size?q>0?[{...x,quantity:q}]:[]:[x])),clear:()=>setItems([])}}>{children}<Toaster position="bottom-right"/></StoreContext.Provider>;
}
export function Arrow(){return <ArrowUpRight size={17}/>;}
export function Brand(){return <span className="brand">CR<span className="brand-slant">E</span>ASE<span className="brand-dot">®</span></span>;}
export function Header(){
  const {items}=useStore();
  const [menu,setMenu]=useState(false);
  const [search,setSearch]=useState(false);
  const [cartOpen,setCartOpen]=useState(false);
  const [dark,setDark]=useState(false);
  const hydrated=useHydrated();
  const totalCount=items.reduce((s,i)=>s+i.quantity,0);
  const subtotal=cartSubtotal(items);

  useEffect(()=>{
    try{
      const saved=localStorage.getItem('crease-theme');
      if(saved==='dark'){
        setDark(true);
        document.documentElement.classList.add('dark');
      }
    }catch{}
  },[]);

  const toggleTheme=()=>{
    setDark(prev=>{
      const next=!prev;
      document.documentElement.classList.toggle('dark',next);
      try{localStorage.setItem('crease-theme',next?'dark':'light');}catch{}
      return next;
    });
  };

  return <>
    <header className="site-header">
      <Link to="/" aria-label="CREASE home"><Brand/></Link>
      <nav className={menu?'main-nav menu-open':'main-nav'} aria-label="Main navigation">
        {([{label:'Home',to:'/'},{label:'Shop',to:'/shop'},{label:'Collections',to:'/collections'},{label:'Tournaments',to:'/tournaments'},{label:'About',to:'/about'},{label:'Support',to:'/support'}] as const).map(n=><Link key={n.to} to={n.to} activeProps={{className:'active'}} onClick={()=>setMenu(false)}>{n.label}</Link>)}
      </nav>
      <div className="header-tools">
        <button type="button" aria-label={dark?'Switch to light mode':'Switch to dark mode'} onClick={toggleTheme} title={dark?'Light mode':'Dark mode'}>
          {dark?<Sun size={18}/>:<Moon size={18}/>}
        </button>
        <button type="button" aria-label="Search products" onClick={()=>setSearch(true)}><Search size={18}/></button>
        <button type="button" className="cart-trigger" aria-label={`Open kit bag, ${totalCount} items`} onClick={()=>setCartOpen(true)}>
          <ShoppingBag size={18}/><span className="cart-count">{totalCount}</span>
        </button>
        <button type="button" className="mobile-toggle" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(!menu)}>{menu?<X size={20}/>:<Menu size={20}/>}</button>
      </div>
      {hydrated&&<span data-testid="app-ready" className="sr-only">Ready</span>}
    </header>

    {cartOpen&&<div className="cart-backdrop" onClick={()=>setCartOpen(false)} aria-hidden="true"/>}
    <aside className={cartOpen?'cart-drawer open':'cart-drawer'} aria-label="Kit bag drawer" aria-hidden={!cartOpen}>
      <div className="cart-drawer-head">
        <div>
          <span className="eyebrow">YOUR KIT BAG</span>
          <h2>{totalCount} {totalCount===1?'ITEM':'ITEMS'}</h2>
        </div>
        <button type="button" className="cart-close" aria-label="Close kit bag" onClick={()=>setCartOpen(false)}><X size={20}/></button>
      </div>
      <div className="cart-drawer-body">
        {items.length===0?(
          <div className="cart-drawer-empty">
            <p>Your kit bag is currently empty.</p>
            <Link to="/shop" className="button dark-button" onClick={()=>setCartOpen(false)}>BROWSE EQUIPMENT <Arrow/></Link>
          </div>
        ):(
          <CartLines/>
        )}
      </div>
      {items.length>0&&(
        <div className="cart-drawer-foot">
          <div className="cart-drawer-subtotal">
            <span>Subtotal</span>
            <strong>{money(subtotal)}</strong>
          </div>
          <div className="cart-drawer-actions">
            <Link to="/cart" className="button pill-button" onClick={()=>setCartOpen(false)}>VIEW FULL BAG <Arrow/></Link>
            <Link to="/checkout" className="button dark-button" onClick={()=>setCartOpen(false)}>CHECKOUT <Arrow/></Link>
          </div>
        </div>
      )}
    </aside>

    <Dialog open={search} onOpenChange={setSearch}><DialogContent><DialogTitle>Find your next game-changer.</DialogTitle><DialogDescription>Search the demo cricket collection.</DialogDescription><form action="/shop" onSubmit={()=>setSearch(false)}><input className="field" name="q" placeholder="Search bats, gloves, kits…" aria-label="Search collection"/><button className="button dark-button" type="submit">SEARCH <Arrow/></button></form></DialogContent></Dialog>
  </>;
}
export function Newsletter(){const [joined,setJoined]=useState(false);return <section className="newsletter"><div><h2><em>STAY</em> IN THE LOOP.</h2><p>New drops. Cricket stories. First access. No noise.</p></div>{joined?<p className="success"><Check size={18}/> You’re on the list. Demo subscription only.</p>:<form onSubmit={e=>{e.preventDefault();setJoined(true);}}><input type="email" required placeholder="Your email address" aria-label="Newsletter email"/><button type="submit">JOIN <span className="round"><Arrow/></span></button></form>}</section>;}
export function Footer(){return <><Newsletter/><footer className="footer"><div className="footer-columns"><div><h3>SHOP</h3><Link to="/shop" search={{category:'Cricket Bats'}}>Cricket bats</Link><Link to="/shop" search={{category:'Batting Pads'}}>Protective gear</Link><Link to="/collections">Complete kits</Link><Link to="/shop" search={{category:'Cricket Clothing'}}>Cricket clothing</Link></div><div><h3>TOURNAMENTS</h3><Link to="/tournaments">Upcoming tournaments</Link><Link to="/schedule">Match schedules</Link><Link to="/schedule" search={{tab:'completed'}}>Results & standings</Link><Link to="/register">Team registration</Link></div><div><h3>ABOUT</h3><Link to="/about">Our story</Link><Link to="/stories">Cricket community</Link><Link to="/about">Our mission</Link><Link to="/support">Get in touch</Link></div><div><h3>SUPPORT</h3><Link to="/support">Shipping & returns</Link><Link to="/support">FAQs</Link><Link to="/support">Privacy policy</Link><span className="footer-note">Client demonstration.<br/>No real orders or payments.</span></div></div><div className="footer-bottom"><span>© 2027 CREASE. Made for the game.</span><span>COLOMBO, SRI LANKA ↗</span></div><div className="giant-brand" aria-hidden="true">CREASE</div></footer></>;}
export function Page({children}:{children:ReactNode}){
  const {pathname}=useLocation();
  const [scrollProgress,setScrollProgress]=useState(0);

  useEffect(()=>{
    let raf=0;
    const updateProgress=()=>{
      raf=0;
      const doc=document.documentElement;
      const max=doc.scrollHeight-window.innerHeight;
      setScrollProgress(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0);
    };
    const onScroll=()=>{
      if(!raf) raf=window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll,{passive:true});
    return ()=>{
      window.removeEventListener('scroll',onScroll);
      window.removeEventListener('resize',onScroll);
      if(raf) window.cancelAnimationFrame(raf);
    };
  },[pathname]);

  useEffect(()=>{
    if(typeof window==='undefined'||typeof IntersectionObserver==='undefined') return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets=Array.from(document.querySelectorAll<HTMLElement>(
      'main .section-title, main .product-card, main .offer-card, main .gear-callout, main .gear-character-frame, main .gear-role-header, main .kit-feature-gallery, main .kit-feature-copy, main .trust-card, main .school-inquiry-copy, main .school-inquiry-card, main .review-card, main .tournament-card, main .story-card, main .kit-card, main .category-card, main .promo h2, main .promo > div, main .about-grid > *'
    ));
    if(reduced){
      targets.forEach(el=>el.classList.add('in-view'));
      return;
    }
    targets.forEach((el,idx)=>{
      el.classList.add('reveal');
      if(!el.style.getPropertyValue('--reveal-delay')){
        el.style.setProperty('--reveal-delay',`${(idx%4)*70}ms`);
      }
    });
    const observer=new IntersectionObserver(
      entries=>{
        for(const entry of entries){
          if(entry.isIntersecting){
            entry.target.classList.add('in-view');
          }else{
            entry.target.classList.remove('in-view');
          }
        }
      },
      {threshold:0.08,rootMargin:'0px 0px -24px 0px'}
    );
    targets.forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[pathname]);

  return <>
    <div className="scroll-progress" style={{transform:`scaleX(${scrollProgress})`}} aria-hidden="true"/>
    <Header/>
    <main>{children}</main>
    <a
      className="whatsapp-fab"
      href="https://wa.me/94770000000?text=Hello%20CREASE%20Cricket%2C%20I%20would%20like%20to%20inquire%20about%20cricket%20equipment%20(Demo)."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Quick WhatsApp inquiry"
    >
      <MessageCircle size={18}/>
      <span>WHATSAPP</span>
    </a>
    <Footer/>
  </>;
}
export function ProductCard({product:p,large=false}:{product:Product;large?:boolean}){const {add}=useStore();return <article className={large?'product-card large-card':'product-card'}><Link to="/shop/$id" params={{id:p.id}} className="product-image"><img src={p.image} alt={p.name} loading="lazy" width={600} height={600}/><span className="badge">{p.badge}</span><span className="image-arrow"><Arrow/></span></Link><div className="product-title"><Link to="/shop/$id" params={{id:p.id}}>{p.name}</Link><strong>{money(p.price)}</strong></div><p>{large?p.description:p.category}</p><div className="product-actions"><span className="stock">{p.stock?'● IN STOCK':'○ COMING SOON'}</span><button disabled={!p.stock} onClick={()=>add(p.id,p.sizes[0]??'Adult')}>ADD TO BAG <Plus size={12}/></button></div></article>;}
export function SectionTitle({first,second,description,children}:{first:string;second:string;description?:string;children?:ReactNode}){return <div className="section-title"><h2><em>{first}</em> {second}</h2><div>{description&&<p>{description}</p>}{children}</div></div>;}
export function Quantity({value,onChange}:{value:number;onChange:(q:number)=>void}){return <div className="quantity"><button aria-label="Decrease quantity" disabled={value<=1} onClick={()=>onChange(value-1)}><Minus size={15}/></button><span>{value}</span><button aria-label="Increase quantity" onClick={()=>onChange(value+1)}><Plus size={15}/></button></div>;}
export function CartLines(){const {items,change}=useStore();return <div>{items.map(i=>{const p=products.find(p=>p.id===i.id);if(!p)return null;return <article className="cart-line" key={i.id+i.size}><img src={p.image} alt={p.name} width={120} height={120}/><div><Link to="/shop/$id" params={{id:p.id}}><strong>{p.name}</strong></Link><p>{i.size} · {money(p.price)}</p><Quantity value={i.quantity} onChange={q=>change(i.id,i.size,q)}/></div><div><strong>{money(p.price*i.quantity)}</strong><button className="remove-button" aria-label={`Remove ${p.name}`} onClick={()=>change(i.id,i.size,0)}><Trash2 size={17}/></button></div></article>;})}</div>;}
export function OrderSummary({delivery=false}:{delivery?:boolean}){const {items}=useStore();const subtotal=cartSubtotal(items);return <div className="order-summary"><h3>YOUR MATCH-DAY TOTAL</h3><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>{delivery&&<div><span>Demo delivery fee</span><strong>{money(items.length?500:0)}</strong></div>}<div className="summary-total"><span>Total</span><strong>{money(subtotal+(delivery&&items.length?500:0))}</strong></div><p>Demonstration only. No payment is collected.</p></div>;}
export function Benefits(){return <div className="benefits"><span><Truck size={19}/> ISLANDWIDE DELIVERY</span><span><ShieldCheck size={19}/> QUALITY THAT GOES THE DISTANCE</span><span><ShoppingBag size={19}/> ALL YOUR GEAR. ONE PLACE.</span></div>;}
