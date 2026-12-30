import player from '@/assets/player.png';
import bat from '@/assets/bat.png';
import gloves from '@/assets/gloves.png';
import helmet from '@/assets/helmet.png';
import kit from '@/assets/cricket-kit.webp';
import pads from '@/assets/pads.jpeg';
import shoes from '@/assets/shoes.jpeg';
import balls from '@/assets/balls.jpeg';
import bag from '@/assets/bag.jpeg';
import clothing from '@/assets/clothing.jpeg';
import keeping from '@/assets/keeping.jpeg';
import crickerProduct from '@/assets/cricker_product.jpeg';
import keeperProduct from '@/assets/keeper_product.jpeg';
export const images = { player, kit, crickerProduct, keeperProduct };
export const categories = ['Cricket Bats','Batting Gloves','Batting Pads','Cricket Helmets','Cricket Shoes','Cricket Balls','Wicket Keeping Equipment','Cricket Bags','Cricket Clothing','Complete Cricket Kits'];
export type Product = { id: string; name: string; category: string; price: number; original: number; image: string; description: string; badge: string; stock: boolean; sizes: string[]; specs: string[]; includes?: string[] };
export const products: Product[] = [
{id:'pro-willow',name:'Pro Edition Willow Bat',category:categories[0]!,price:32500,original:38000,image:bat,description:'Made for the sweet spot. Grade 1 English willow, a balanced pickup and a powerful mid-profile.',badge:'NEW DROP',stock:true,sizes:['Short Handle','Size 6','Harrow'],specs:['Grade 1 English willow','Mid sweet spot','Weight: 2 lb 8 oz','12-piece cane handle']},
{id:'elite-gloves',name:'Elite Batting Gloves',category:categories[1]!,price:8500,original:8500,image:gloves,description:'A confident grip. Supple leather palms and multi-layer protection for every innings.',badge:'BEST SELLER',stock:true,sizes:['Youth','Medium','Large'],specs:['Premium leather palm','Split finger protection','Right hand / left hand']},
{id:'stealth-helmet',name:'Stealth Pro Helmet',category:categories[3]!,price:14500,original:14500,image:helmet,description:'Stay focused. Lightweight protection, adjustable fit and a clear field of vision.',badge:'NEW',stock:true,sizes:['Small','Medium','Large'],specs:['Adjustable steel grille','High-impact shell','Ventilated inner padding']},
{id:'classic-pads',name:'Classic Batting Pads',category:categories[2]!,price:11000,original:12500,image:pads,description:'Traditional protection, modern comfort. Lightweight pads that move with your game.',badge:'SAVE 12%',stock:true,sizes:['Youth','Adult'],specs:['High-density foam','Three secure straps','Ambidextrous fit']},
{id:'pace-shoes',name:'Pace Cricket Shoes',category:categories[4]!,price:12500,original:12500,image:shoes,description:'Find your footing with a cushioned midsole and all-round grip.',badge:'ESSENTIAL',stock:true,sizes:['UK 7','UK 8','UK 9','UK 10'],specs:['Rubber traction sole','Breathable upper','Cushioned heel']},
{id:'match-ball',name:'Match Leather Ball',category:categories[5]!,price:2500,original:2500,image:balls,description:'Hand-stitched leather with a pronounced seam. Ready for match day.',badge:'CLUB FAVOURITE',stock:true,sizes:['156 g','142 g'],specs:['Four-piece leather','Hand-stitched seam','Red / white variation']},
{id:'keeper-gloves',name:'Club Keeping Gloves',category:categories[6]!,price:7500,original:7500,image:keeping,description:'Soft catches and secure grip behind the stumps.',badge:'ESSENTIAL',stock:true,sizes:['Youth','Adult'],specs:['Padded cuffs','Rubber grip palm','Flexible webbing']},
{id:'wheelie-bag',name:'Tour Wheelie Kit Bag',category:categories[7]!,price:16000,original:16000,image:bag,description:'One bag for every away game. Room for your full kit and more.',badge:'NEW',stock:true,sizes:['One size'],specs:['Wheel transport','Separate bat pocket','90 litre capacity']},
{id:'club-shirt',name:'Club Whites Shirt',category:categories[8]!,price:4500,original:4500,image:clothing,description:'Breathable match whites, built for long days at the crease.',badge:'COMING SOON',stock:false,sizes:['S','M','L','XL'],specs:['Moisture-wicking fabric','Regular fit','Machine washable']},
{id:'beginner-kit',name:'The First Innings Kit',category:categories[9]!,price:45000,original:52500,image:kit,description:'Your first step into the game. Everything you need to get started.',badge:'BEGINNER',stock:true,sizes:['Youth','Adult'],specs:['Kashmir willow bat','Club-level protection','Complete starter package'],includes:['Cricket bat','Batting pads','Batting gloves','Helmet','Thigh & abdominal guards','Cricket shoes','Kit bag']},
{id:'club-kit',name:'The Club Player Kit',category:categories[9]!,price:75000,original:92500,image:bat,description:'From weekly nets to weekend wins. A complete kit for the committed club player.',badge:'MOST POPULAR',stock:true,sizes:['Youth','Adult'],specs:['English willow bat','Premium club protection','Full match-day equipment'],includes:['English willow bat','Elite gloves','Batting pads','Stealth helmet','Thigh & abdominal guards','Pace shoes','Tour kit bag']},
{id:'professional-kit',name:'The Professional Kit',category:categories[9]!,price:125000,original:148000,image:player,description:'No compromises. Top-tier equipment for the biggest stages.',badge:'PRO LEVEL',stock:true,sizes:['Adult'],specs:['Grade 1 English willow','Professional protection','Premium complete equipment'],includes:['Pro willow bat','Pro gloves & pads','Pro helmet','Thigh & abdominal guards','Spiked cricket shoes','Premium wheelie bag']}
];
export const money = (n: number) => 'LKR ' + n.toLocaleString('en-US');
export type CartItem = { id: string; size: string; quantity: number };
export function cartSubtotal(items: CartItem[]) { return items.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id)?.price??0)*item.quantity,0); }
export function addCartItem(items: CartItem[], id: string, size: string, quantity=1): CartItem[] { const p=products.find(p=>p.id===id); if(!p?.stock || quantity<1 || !Number.isInteger(quantity)) return items; const found=items.find(i=>i.id===id&&i.size===size); return found?items.map(i=>i===found?{...i,quantity:i.quantity+quantity}:i):[...items,{id,size,quantity}]; }
export const tournaments = [
{id:'colombo-premier',name:'Colombo Premier League',format:'T20',date:'15–22 FEB 2027',start:'15 February 2027',end:'22 February 2027',venue:'SSC Cricket Ground, Colombo',organizer:'Colombo Cricket Collective',deadline:'5 February 2027',fee:15000,status:'Registration Open',teams:16},
{id:'schools-cup',name:'Next Gen Schools Cup',format:'50 OVERS',date:'08–15 MAR 2027',start:'8 March 2027',end:'15 March 2027',venue:'Pallekele Stadium, Kandy',organizer:'Next Gen Cricket Association',deadline:'25 February 2027',fee:10000,status:'Upcoming',teams:12},
{id:'club-championship',name:'Southern Club Championship',format:'T20',date:'20–27 JAN 2027',start:'20 January 2027',end:'27 January 2027',venue:'Galle International Stadium',organizer:'Southern Cricket Clubs',deadline:'10 December 2026',fee:12000,status:'Registration Closed',teams:8}
];
export const stories=[{id:'passion',name:'THE PASSION BEHIND THE GAME.',label:'COMMUNITY',description:'Early mornings. Long innings. A love that never leaves.',body:'Before the crowds arrive, the game belongs to the people who show up. Our local cricket community is built on shared nets, patient coaches and the belief that every player deserves a chance. From school grounds to club cricket, the next great innings starts with a simple love for the game.'},{id:'sound',name:'THE SOUND OF THE SWEET SPOT.',label:'THE CRAFT',description:'A closer look at the craft behind every great bat.',body:'The unmistakable sound of willow meeting leather is the result of care and craft. Grain, balance and pickup matter more than appearances. Choose a bat that feels natural in your hands, protect it with proper knocking-in, and let every session build your confidence.'},{id:'next-generation',name:'THE NEXT GENERATION.',label:'PLAYER STORIES',description:'Meet the players making the game their own.',body:'Across Sri Lanka, young cricketers are writing their own stories. School matches, weekend leagues and local tournaments create a space to learn, compete and belong. This is a demonstration editorial story celebrating those everyday players.'}];
export type GearGuideRole = 'batter' | 'keeper';
export const gearGuides: Record<GearGuideRole, { label: string; title: string; subtitle: string; image: string; items: { name: string; protects: string; detail: string; productId: string }[] }> = {
  batter: {
    label: 'Batter & Fielder',
    title: 'MATCH-DAY PLAYER PROTECTION',
    subtitle: 'Understand what each piece of gear protects before you buy.',
    image: crickerProduct,
    items: [
      { name: 'Cricket Helmet', protects: 'Head, temple & jaw', detail: 'High-impact outer shell and steel grille absorb bouncer and top-edge impacts.', productId: 'stealth-helmet' },
      { name: 'Batting Gloves', protects: 'Fingers, knuckles & thumb', detail: 'Split-finger high-density foam with supple leather palms for shock absorption and bat control.', productId: 'elite-gloves' },
      { name: 'English Willow Bat', protects: 'Wrist & forearm comfort via balanced pickup', detail: 'Grade 1 willow with 12-piece cane handle reduces vibration on mishits.', productId: 'pro-willow' },
      { name: 'Batting Leg Guards (Pads)', protects: 'Shins, knees & ankles', detail: 'Cane-ribbed front and knee rolls shield against fast deliveries and LBW-line impacts.', productId: 'classic-pads' },
      { name: 'Cricket Shoes', protects: 'Ankles, arches & heels', detail: 'Turf traction sole and cushioned midsole prevent slipping while running between wickets.', productId: 'pace-shoes' },
      { name: 'Wheeled Kit Bag & Balls', protects: 'Gear longevity & match readiness', detail: '90L compartmentalized wheelie bag keeps bats and pads damage-free during school travel.', productId: 'wheelie-bag' },
    ],
  },
  keeper: {
    label: 'Wicket Keeper',
    title: 'BEHIND-THE-STUMPS PROTECTION',
    subtitle: 'Specialized agile protection for standing up to the stumps.',
    image: keeperProduct,
    items: [
      { name: 'Wicket-Keeping Helmet', protects: 'Face, eyes & skull', detail: 'Essential when standing up to spinners or medium pacers to guard against sudden deflections.', productId: 'stealth-helmet' },
      { name: 'Wicket-Keeping Gloves', protects: 'Palms, fingertips & wrists', detail: 'Dimpled rubber catching palm, reinforced webbing, and wide cuffs cushion 140 km/h takes.', productId: 'keeper-gloves' },
      { name: 'Wicket-Keeping Pads', protects: 'Lower legs & knees', detail: 'Ultralight, compact leg guards built for rapid crouching and lateral dives without bulk.', productId: 'classic-pads' },
      { name: 'Spiked Cricket Shoes', protects: 'Feet & ankles during dives', detail: 'High-grip turf traction for explosive sideways movement behind the stumps.', productId: 'pace-shoes' },
      { name: 'Match Leather Balls', protects: 'Consistent bounce & seam feel', detail: 'Four-piece hand-stitched leather balls ideal for keeping drills and school match days.', productId: 'match-ball' },
      { name: 'Wheeled Kit Bag', protects: 'Organized storage for keeping gear', detail: 'Heavy-duty dividers keep keeping gloves, inner gloves, and pads aired and protected.', productId: 'wheelie-bag' },
    ],
  },
};
export const reviews = [
  { id: 'rev-1', name: 'Nalin Perera', role: 'Master-in-Charge, Royal College Sports Council (Demo)', rating: 5, quote: 'Ordering 18 complete U-15 and U-19 kits for our school season was effortless. The bulk quotation arrived the same day and every bat and pad passed our coach’s inspection.' },
  { id: 'rev-2', name: 'Kavindu Silva', role: '1st XI Captain, Kandy Schools Cricket (Demo)', rating: 5, quote: 'The Pro Edition Willow Bat has an incredible pickup right out of the wrapper. The player gear guide also helped our junior squad pick the right helmet and pad sizes.' },
  { id: 'rev-3', name: 'Dineth Jayawardena', role: 'Wicket-Keeper, Southern Club XI (Demo)', rating: 5, quote: 'Club Keeping Gloves have serious palm grip even in humid afternoon sessions. Great value compared to buying individual pieces elsewhere.' },
];
export const sizeRecommendations = [
  { id: 'u11', height: "Under 4'9\"", age: 'Under 11', batSize: 'Size 4 / Size 5', padSize: 'Youth (Small)', gloveSize: 'Youth', knockingTip: 'Knock in the edges and toe gently for 2 hours with a wooden mallet before net sessions.' },
  { id: 'u13', height: "4'9\" – 5'2\"", age: '11–13 yrs', batSize: 'Size 6', padSize: 'Youth', gloveSize: 'Youth', knockingTip: 'Apply a light coat of raw linseed oil and knock in for 3–4 hours before facing leather balls.' },
  { id: 'u15', height: "5'2\" – 5'7\"", age: '13–15 yrs', batSize: 'Harrow', padSize: 'Youth / Small Adult', gloveSize: 'Medium', knockingTip: 'Focus knocking-in along the edges and lower sweet spot; use an anti-scuff sheet for longevity.' },
  { id: 'u19', height: "5'7\" – 6'0\"", age: '15+ & Adult', batSize: 'Short Handle (SH)', padSize: 'Adult', gloveSize: 'Medium / Large', knockingTip: '4–6 hours of progressive mallet knocking-in, then start with old soft leather balls in the nets.' },
  { id: 'tall', height: "Over 6'0\"", age: 'Tall Adult', batSize: 'Long Handle (LH)', padSize: 'Adult (Long)', gloveSize: 'Large', knockingTip: 'Ensure toe guard protection is fitted and knock in both edges evenly before match play.' },
];
export const partnerCircuits = [
  'COLOMBO SCHOOLS XI',
  'KANDY CENTRAL CIRCUIT',
  'GALLE & SOUTHERN XI',
  'JAFFNA NORTHERN SCHOOLS',
  'U-13 TO 1ST XI SQUADS',
];
export function head(title:string,description:string) { return {meta:[{title:title+' | CREASE'},{name:'description',content:description},{property:'og:title',content:title+' | CREASE'},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
