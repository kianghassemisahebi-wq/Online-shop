const products=[
{id:1,n:'شومیز لینن آستین پفی',cat:'tops',price:1180000,off:15,img:'assets/products/shomizjean1.jpg'},
{id:2,n:'شلوار جین بگ زاپ‌دار',cat:'pants',price:1590000,off:0,img:'assets/products/jean1.jpg'},
{id:3,n:'کت بامبر کالج',cat:'jacket',price:2290000,off:0,img:'assets/products/bomber1.jpg'},
{id:4,n:'شلوار جین مام استایل',cat:'pants',price:1390000,off:10,img:'assets/products/jean0.jpg'},
{id:5,n:'پلیور بافت زمستانی',cat:'tops',price:1350000,off:10,img:'assets/products/quilt1.jpg'},
{id:6,n:'کت جین اورسایز',cat:'jacket',price:2150000,off:0,img:'assets/products/tommy1.jpg'},
{id:7,n:'کت بامبر روزمره',cat:'jacket',price:2490000,off:15,img:'assets/products/bomber2.jpg'},
{id:8,n:'استایل جین منتخب',cat:'pants',price:1490000,off:0,img:'assets/products/tommy2.jpg'}
];
let category='all', query='', favs=new Set(), cart=[];
const toman=n=>new Intl.NumberFormat('fa-IR').format(n)+' تومان';
const grid=document.querySelector('#grid'), toast=document.querySelector('#toast');
function render(){
 let list=products.filter(p=>(category==='all'||(category==='sale'?p.off>0:p.cat===category))&&p.n.includes(query));
 grid.innerHTML=list.map(p=>`<article class="product"><div class="photo"><img src="${p.img}" alt="${p.n}"><span class="tag">${p.off?'٪'+p.off+' تخفیف':'منتخب لینامون'}</span><button class="heart ${favs.has(p.id)?'on':''}" data-fav="${p.id}" aria-label="علاقه‌مندی">♡</button></div><div class="details"><h3>${p.n}</h3><div class="price">${toman(Math.round(p.price*(100-p.off)/100))}${p.off?`<span class="old">${toman(p.price)}</span>`:''}</div><button class="add" data-add="${p.id}">افزودن به سبد خرید +</button></div></article>`).join('')||'<p>محصولی با این مشخصات پیدا نشد.</p>';
 document.querySelector('#resultCount').textContent=new Intl.NumberFormat('fa-IR').format(list.length)+' محصول';
 document.querySelector('#favCount').textContent=favs.size;document.querySelector('#cartCount').textContent=cart.length;
}
function notify(s){toast.textContent=s;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1700)}
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-filter],[data-cat]');
 if(f){category=f.dataset.filter||f.dataset.cat;document.querySelectorAll('.chips button,.nav button').forEach(b=>b.classList.toggle('selected',b.dataset.filter===category));document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.cat===category));render()}
 const fav=e.target.closest('[data-fav]');if(fav){let id=+fav.dataset.fav;favs.has(id)?favs.delete(id):favs.add(id);render();notify('علاقه‌مندی‌ها به‌روزرسانی شد')}
 const add=e.target.closest('[data-add]');if(add){cart.push(+add.dataset.add);render();notify('به سبد خرید نمایشی اضافه شد')}
});
document.querySelector('#search').addEventListener('input',e=>{query=e.target.value.trim();render()});
document.querySelector('#favorites').addEventListener('click',()=>{category='all';const only=[...favs];grid.innerHTML=products.filter(p=>only.includes(p.id)).map(p=>`<article class="product"><div class="photo"><img src="${p.img}"></div><div class="details"><h3>${p.n}</h3><div class="price">${toman(p.price)}</div></div></article>`).join('')||'<p>هنوز محصولی ذخیره نکرده‌اید.</p>';document.querySelector('#resultCount').textContent='علاقه‌مندی‌ها'});
document.querySelector('#cart').addEventListener('click',()=>notify(cart.length?'سبد خرید نمایشی: '+cart.length+' محصول':'سبد خرید شما خالی است'));
render();