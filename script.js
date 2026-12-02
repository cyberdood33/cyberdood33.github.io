const menu=document.querySelector(".nav-toggle"),nav=document.querySelector(".topbar nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
const progress=document.getElementById("scrollProgress");
addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%"},{passive:true});
const stats=window.PORTFOLIO_STATS||{};
for(const [key,id] of [["rooms","roomsMetric"],["rank","rankMetric"],["streak","streakMetric"]]){
 const value=stats[key]; if(value!==undefined && value!==null && String(value).trim()!=="")document.getElementById(id).textContent=value;
}
