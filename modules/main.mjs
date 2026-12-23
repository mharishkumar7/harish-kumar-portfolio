import {render} from "./render.mjs";
import {initMotion} from "./motion.mjs";
render();
initMotion();
const menu=document.querySelector(".menu"), nav=document.querySelector("#nav");
menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));
});
nav.addEventListener("click",e=>{
  if(e.target.closest("a")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}
});
document.querySelectorAll("[data-skill-filter]").forEach(button=>{
  button.addEventListener("click",()=>{
    const filter=button.dataset.skillFilter;
    document.querySelectorAll("[data-skill-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
    document.querySelectorAll("[data-skill]").forEach(card=>{
      card.hidden=filter!=="all" && card.dataset.skill!==filter;
      if(!card.hidden)card.classList.add("visible");
    });
  });
});
