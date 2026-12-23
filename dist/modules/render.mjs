import {projects,milestones,distinctions} from "./content.mjs";
const $=id=>document.getElementById(id);
const experience=[
  ["Mar – Apr 2025","Software Developer","Spark Innovate Tech","Developed a full-stack water quality monitoring system and optimized backend data pipelines for real-time alerts."],
  ["10 weeks","MERN Stack Development Intern","IIT Ropar","Gained hands-on experience building full-stack applications with the MERN stack."],
  ["Aug – Sep 2024","Machine Learning Intern","Bigbucks","Built and evaluated wine quality prediction models using regression, random forests and SVM."]
];
const skills=[
  ["Languages",["Python","C","JavaScript","Java"]],
  ["Web development",["React","Next.js","Node.js","Express","HTML","CSS"]],
  ["Data & tools",["MongoDB","MySQL","Supabase","Firebase","Git","Postman"]],
  ["Foundations",["DSA","OOP","DBMS","Operating Systems","Computer Networks"]],
  ["Applied technology",["IoT","Cloud Computing","REST APIs"]],
  ["AI & Machine Learning",["Python","Machine Learning","Data Preprocessing","Feature Engineering","Linear Regression","Random Forest","SVM","Prompt Engineering","Gemini","ElevenLabs","FFmpeg"]]
];
const metrics=[["SIH ’25","Hackathon winner"],["Singapore–India","Hackathon finalist"],["$3.5k","IEEE EPICS funding"],["240+","Peers mentored"],["8.83","CGPA / 10"]];
const tags=items=>`<div class="tags">${items.map(x=>`<span>${x}</span>`).join("")}</div>`;
const image=id=>`assets/${id}.webp`;
const projectImages=["assets/adgen.svg","assets/warehouse.svg","assets/sih.webp","assets/solvathon.webp","assets/hemoglobin.svg","assets/video-generator.svg"];
const skillSymbols=[
  "M20 18 7 32l13 14M44 18l13 14-13 14M37 10 27 54",
  "M8 14h48v36H8zM8 23h48M15 18h2m5 0h2",
  "M10 19c0-8 44-8 44 0s-44 8-44 0zm0 0v26c0 8 44 8 44 0V19M10 32c0 8 44 8 44 0",
  "M12 14h40v36H12zM20 23h24M20 32h24M20 41h14",
  "M32 8 9 22v20l23 14 23-14V22zM9 22l23 14 23-14M32 36v20",
  "M32 8v10m0 28v10M8 32h10m28 0h10M15 15l8 8m18 18 8 8m0-34-8 8M23 41l-8 8M23 32a9 9 0 1 0 18 0 9 9 0 1 0-18 0"
];
const symbol=i=>`<svg class="skill-symbol" viewBox="0 0 64 64" aria-hidden="true"><path pathLength="1" d="${skillSymbols[i]}"/></svg>`;
export function render(){
  $("metrics").innerHTML=metrics.map(([v,l])=>`<div class="metric"><strong>${v}</strong><span>${l}</span></div>`).join("");
  $("timeline").innerHTML=experience.map(([date,title,org,desc])=>`<article data-reveal><time>${date}</time><div><h3>${title}</h3><div class="card-label">${org}</div><p>${desc}</p></div></article>`).join("");
  $("project-list").innerHTML=projects.map((p,i)=>`<article class="project-card" data-reveal><div class="card-label">PROJECT / 0${i+1} · ${p.type}</div>
    <div class="project-visual"><img class="project-image" src="${projectImages[i]}" alt="Project illustration or documentation for ${p.title}" loading="lazy"><span class="visual-index" aria-hidden="true">0${i+1} / 0${projects.length}</span></div>
    <h3>${p.title}</h3><p>${p.description}</p>${tags(p.tags)}
    <details class="project-notes"><summary>Explore project notes</summary><p>${p.detail}</p></details>
    ${p.url?`<a class="line-link project-live" href="${p.url}" target="_blank" rel="noopener noreferrer">Launch simulator ↗</a>`:""}</article>`).join("");
  $("awards").innerHTML=milestones.slice(0,3).map(([id,title,category,date,desc])=>`<article class="award" data-reveal><img src="${image(id)}" alt="" loading="lazy"><div class="award-body"><div class="card-label">${date}</div><h3>${title}</h3><p>${desc}</p></div></article>`).join("");
  $("skill-list").innerHTML=skills.map(([name,items],i)=>`<article class="skill" data-skill="${i===skills.length-1?"ai":"general"}" data-reveal>${symbol(i)}<h3>${name}</h3>${tags(items)}</article>`).join("");
  let expanded=false, galleryExpanded=false;
  function renderDistinctions(){
    $("distinctions").innerHTML=(expanded?distinctions:distinctions.slice(0,6)).map(([title,category,desc])=>`<article class="distinction"><div class="card-label">${category}</div><h3>${title}</h3><p>${desc}</p></article>`).join("");
    $("expand").textContent=expanded?"Show fewer ↑":"View all distinctions ↓";
    $("expand").setAttribute("aria-expanded",String(expanded));
  }
  function renderGallery(){
    $("gallery-grid").innerHTML=(galleryExpanded?milestones:milestones.slice(0,6)).map(([id,title],i)=>`<button class="gallery-item" data-image="${id}" data-title="${title}"><img src="${image(id)}" alt="" loading="lazy"><span>${title}</span></button>`).join("");
    $("gallery-more").textContent=galleryExpanded?"Show less ↑":"Show full gallery ↓";
    $("gallery-more").setAttribute("aria-expanded",String(galleryExpanded));
  }
  $("expand").onclick=()=>{expanded=!expanded;renderDistinctions();};
  $("gallery-more").onclick=()=>{galleryExpanded=!galleryExpanded;renderGallery();};
  $("gallery-grid").addEventListener("click",e=>{
    const button=e.target.closest("[data-image]");
    if(!button)return;
    $("viewer-image").src=image(button.dataset.image);
    $("viewer-image").alt=button.dataset.title;
    $("viewer-caption").textContent=button.dataset.title;
    $("viewer").showModal();
  });
  $("close").onclick=()=>$("viewer").close();
  renderDistinctions();renderGallery();
}
