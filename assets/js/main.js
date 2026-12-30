
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');
 if(menu)menu.addEventListener('click',()=>links.classList.toggle('open'));
 const y=document.querySelector('#year'); if(y)y.textContent=new Date().getFullYear();
 const search=document.querySelector('#project-search'),sort=document.querySelector('#project-sort'),grid=document.querySelector('#project-grid');
 if(search&&grid){
  const cards=[...grid.children];
  const apply=()=>{
   const q=search.value.toLowerCase();
   cards.forEach(c=>c.style.display=c.textContent.toLowerCase().includes(q)?'':'none');
   const sorted=[...cards].sort((a,b)=>sort.value==='old'?a.dataset.date.localeCompare(b.dataset.date):b.dataset.date.localeCompare(a.dataset.date));
   sorted.forEach(c=>grid.appendChild(c));
  };
  search.addEventListener('input',apply); sort.addEventListener('change',apply); apply();
 }
});
