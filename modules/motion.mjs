export function initMotion(){
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const fine=matchMedia("(hover: hover) and (pointer: fine)");
  if(fine.matches && !reduce.matches){
    document.querySelectorAll(".project-visual,.skill,.gallery-item").forEach(el=>{
      el.addEventListener("pointermove",event=>{
        const r=el.getBoundingClientRect();
        const x=(event.clientX-r.left)/r.width, y=(event.clientY-r.top)/r.height;
        el.style.setProperty("--pointer-x",`${x*100}%`);
        el.style.setProperty("--pointer-y",`${y*100}%`);
        el.style.setProperty("--tilt-x",`${(0.5-y)*5}deg`);
        el.style.setProperty("--tilt-y",`${(x-0.5)*5}deg`);
      });
      el.addEventListener("pointerleave",()=>{
        ["--pointer-x","--pointer-y","--tilt-x","--tilt-y"].forEach(p=>el.style.removeProperty(p));
      });
    });
  }
  if("IntersectionObserver" in window && !reduce.matches){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}});
    },{threshold:.08});
    document.querySelectorAll("[data-reveal]").forEach((el,i)=>{
      if(el.getBoundingClientRect().top>innerHeight){
        el.style.setProperty("--reveal-delay",`${(i%3)*65}ms`);
        el.classList.add("reveal-ready");observer.observe(el);
      }
    });
    reduce.addEventListener("change",e=>{
      if(e.matches){document.querySelectorAll(".reveal-ready").forEach(el=>el.classList.add("visible"));observer.disconnect();}
    });
  }
  const header=document.querySelector(".site-header"), progress=document.querySelector(".progress");
  const links=[...document.querySelectorAll("#nav a")];
  const sections=[...document.querySelectorAll("main section[id]")];
  let pending=false;
  function update(){
    header.classList.toggle("scrolled",scrollY>30);
    const range=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform=`scaleX(${range>0?Math.min(1,scrollY/range):0})`;
    let current="";
    sections.forEach(s=>{if(s.getBoundingClientRect().top<=100)current=s.id;});
    links.forEach(a=>{if(a.hash===`#${current}`)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
    pending=false;
  }
  addEventListener("scroll",()=>{if(!pending){pending=true;requestAnimationFrame(update);}},{passive:true});
  addEventListener("resize",update);update();
}
