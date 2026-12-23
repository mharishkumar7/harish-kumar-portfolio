const projects = [
  {title:"AdGen Studio — Motion Video Creator",type:"Browser-based video creation",tags:["Motion templates","Scene editing","Video export"],art:"adgen",url:"https://mharishkumar7.github.io/adgen-studio/",description:"A browser-based video creation platform that transforms personal profiles and product descriptions into animated promotional videos. It supports customizable motion templates, vibrant color palettes, photo uploads, editable scenes, background music and 720p video export.",detail:"Explore AdGen Studio to customize scenes and create promotional videos in the browser."},
  {title:"Stackwise · Warehouse Lab",type:"Reinforcement learning · Simulation",tags:["Reinforcement learning","Optimization","Simulation"],art:"warehouse",url:"https://mharishkumar7.github.io/stackwise-warehouse-lab/",description:"An interactive warehouse optimization simulator exploring reinforcement learning concepts and intelligent product placement. It evaluates placement decisions using warehouse compactness, product adjacency, safety constraints and storage efficiency.",detail:"Explore the simulator to see how placement choices affect the warehouse across competing optimization criteria."},
  {title:"Hot Metal Ladle Tracking",type:"SIH 2025 · Winner",tags:["UWB","LoRa","OCR","Real-time systems"],art:"ladle",description:"A real-time tracking system for steel manufacturing environments. The system combines UWB and LoRa communication with OCR-based station recognition and a local monitoring server to help teams track hot metal ladles.",detail:"Developed as part of the Smart India Hackathon team. The project focused on visibility and monitoring in an industrial setting."},
  {title:"IoT Aquaculture System",type:"SDG 14 · Solvathon",tags:["IoT","Sensors","Dashboard"],art:"water",description:"An autonomous aquaculture concept with sensor feedback and a monitoring dashboard for real-time water quality tracking and control.",detail:"The project received second prize at Sairam SDG Solvathon 4.0. Its focus was reducing manual intervention through continuous monitoring."},
  {title:"Portable Hemoglobin Monitor",type:"IEEE EPICS · Grant",tags:["PPG","Prototyping","Health technology"],art:"pulse",description:"A non-invasive hemoglobin estimation device using dual-wavelength photoplethysmography (PPG).",detail:"Led the team that secured approximately $3.5k in IEEE EPICS funding for development of the device."},
  {title:"AI Video Ad Generator",type:"AI workflow",tags:["Gemini","ElevenLabs","FFmpeg"],art:"video",description:"An AI video generation pipeline that turns website content into video advertisements using browser automation, generative AI, voice synthesis and video processing.",detail:"The architecture brings together Playwright, Google Gemini, ElevenLabs and FFmpeg to coordinate the generation workflow."}
];

const milestones = [
  ["sih","Smart India Hackathon","Awards","2025","Joint winner at the Smart India Hackathon hardware edition for the Hot Metal Ladle Tracking System."],
  ["singapore","Singapore–India Hackathon","Awards","2026","Selected as one of 60 participants representing India in the international hackathon."],
  ["solvathon","Sairam SDG Solvathon","Awards","2025","Second prize for the Smart Aquaculture project under Sustainable Development Goal 14."],
  ["cloud","Cloud Computing","Certifications","NPTEL · 91%","Elite certification, top 2%, IIT Kharagpur."],
  ["iot","Introduction to IoT","Certifications","NPTEL · 90%","Elite certification, top 2%, IIT Kharagpur."],
  ["python","The Joy of Computing using Python","Certifications","NPTEL · 85%","Elite certification, top 5%, IIT Madras."],
  ["dsa","Data Structures using Python","Certifications","NPTEL · 76%","Programming, Data Structures and Algorithms using Python, elite certification, top 5%."],
  ["design","Design Thinking – A Primer","Certifications","NPTEL · 75%","Elite certification with silver medal recognition."],
  ["innovathon","Sairam SDG Innovathon","Awards","2026","First prize for an innovation under Sustainable Development Goal 14."],
  ["recognitions","SIH recognition ceremony","Awards","2025","Recognition of the Smart India Hackathon winning team."],
  ["xtreme","IEEE Xtreme 18.0","Awards","2024","Ranked first in the university in the IEEE Xtreme programming competition."],
  ["coding-stage","SaiComFest","Awards","Coding & innovation","Recognition at the national-level technical festival."],
  ["coding-award","Coding competition","Awards","Inter-college","Recognition for competitive programming."],
  ["mentoring","Peer mentoring","Community","SOAR program","Mentored students in C and Python fundamentals. The résumé records 240+ peers mentored."],
  ["speaking","Technical presentations","Community","Public speaking","Presenting ideas at a technical event."],
  ["collaboration","Project presentations","Community","Collaboration","Discussing a project with peers and evaluators."],
  ["nss","NSS volunteering","Community","2025","Participated in a five-day village development camp, including a medical camp and tree planting."],
  ["scout","Scout advocate recognition","Community","Global Development Village","Represented SDG 8, Decent Work and Economic Growth, at the Global Development Village."]
];
const distinctions = [
  ["Yukthi Finalist","Innovation","Selected as a finalist in Yukthi."],
  ["CIT College Coding Competition","Competition","First place among 500+ participants, solving all problems using a new programming language."],
  ["New Prince College Coding Event","Competition","First prize in an inter-college coding competition with 100+ participants."],
  ["C-Thon","Competition","Winner and Top Coder among hundreds of participants."],
  ["Cybersecurity CTF","Competition","Placed in the top three."],
  ["SaiComFest Innovation","Innovation","First place for an innovative idea supporting fish farmers."],
  ["BIS Technical Events","Competition","Winner in four technical events across multiple semesters."],
  ["Convergence Innovation","Innovation","First place for an idea on efficient energy storage from solar panels."],
  ["Mock Committee Technical Meeting","Competition","First prize for developing an innovative product selling strategy."],
  ["Saveetha Engineering College Debate","Communication","Received Best Speaker recognition and a medal."],
  ["Radio Jockey Speaking Competition","Communication","Ranked first among 60+ participants."],
  ["Mime Competition","Communication","Reached the final round with a performance highlighting equality in society."],
  ["BIS Republic Day Quiz","Competition","Received a consolation prize from the Bureau of Indian Standards."],
  ["HackWithInfy","Competition","Cleared all rounds of the Infosys competition."],
  ["PGPA Department Ranking","Academics","Ranked second in the CSE department leaderboard with a PGPA of 7.62."],
  ["SkillRack","Academics","Placed in the department’s top five."],
  ["IEEE Xtreme University Rank 1","Competition","Ranked first in the university in the global programming competition."],
  ["Incubation Centre Contribution","Leadership","Contributed to the Sairam Incubation Centre tech team by designing an application and its architecture."],
  ["IEEE Day 2025","Leadership","Organized a chatbot development competition."],
  ["IEEE Membership Drive","Leadership","Supported the membership drive for first-year students."],
  ["Skill Development Club","Leadership","Served as a Magic Member and contributed to student skill development."],
  ["IEEE Society Memberships","Leadership","Contributed as a member of IEEE EPS, SSCS and the ITS membership drive team."],
  ["Mega Blood Donation Camp","Community","Supported the 27th Mega Blood Donation Camp as part of the Scouts and Guides announcement team."],
  ["Nipun Camp","Community","Completed Nipun Camp under Bharath Scouts and Guides."],
  ["College Volleyball","Sports","Represented the department during college sports day."],
  ["AI/ML Internship Recognition","Experience","Ranked first in project completion during the four-week Bigbucks internship."]
];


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
function render(){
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

function initMotion(){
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
