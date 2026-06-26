function toggleMenu(){document.getElementById('nav').classList.toggle('nav-open')}
const eventDate = new Date('2026-08-29T09:00:00-03:00');
function updateCountdown(){
  const el=document.getElementById('countdown'); if(!el) return;
  const diff=eventDate-new Date();
  if(diff<=0){el.textContent='Today is the day!';return;}
  const d=Math.floor(diff/86400000), h=Math.floor(diff%86400000/3600000), m=Math.floor(diff%3600000/60000);
  el.textContent=`${d} days • ${h} hours • ${m} minutes`;
}
setInterval(updateCountdown,60000); updateCountdown();
