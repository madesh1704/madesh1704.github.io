
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');
 if(menu)menu.addEventListener('click',()=>links.classList.toggle('open'));
 const y=document.querySelector('#year'); if(y)y.textContent=new Date().getFullYear();
 const topBtn=document.createElement('button');topBtn.id='topBtn';topBtn.textContent='↑';topBtn.setAttribute('aria-label','Back to top');
 document.body.appendChild(topBtn);
 addEventListener('scroll',()=>topBtn.style.display=scrollY>500?'block':'none');
 topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
 const tw=document.querySelector('#typewriter');
 if(tw){
  const phrases=["Hi, I'm Madesh.","Civil Engineering Student","From Madurai, Tamil Nadu","Designing structures. Building the future."];
  let p=0,i=0,del=false;
  const tick=()=>{
   const s=phrases[p];
   tw.textContent=s.slice(0,i);
   if(!del){i++; if(i>s.length){del=true; return setTimeout(tick,1600);}}
   else{i--; if(i===0){del=false;p=(p+1)%phrases.length;}}
   setTimeout(tick,del?38:78);
  }; tick();
 }
 const search=document.querySelector('#project-search'),sort=document.querySelector('#project-sort'),grid=document.querySelector('#project-grid');
 if(search&&grid){
  const cards=[...grid.children];
  const apply=()=>{
   const q=search.value.toLowerCase();let shown=0;
   cards.forEach(c=>{const on=c.textContent.toLowerCase().includes(q);c.style.display=on?'':'none';if(on)shown++;});
   [...cards].sort((a,b)=>sort.value==='old'?a.dataset.date.localeCompare(b.dataset.date):b.dataset.date.localeCompare(a.dataset.date)).forEach(c=>grid.appendChild(c));
   const pg=document.querySelector('#page-count'); if(pg)pg.textContent='1 - '+shown+' from '+shown+' project';
  };
  search.addEventListener('input',apply); sort.addEventListener('change',apply); apply();
 }
});
