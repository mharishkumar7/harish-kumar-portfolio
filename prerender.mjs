import {render} from "./modules/render.mjs";
import {writeFileSync} from "node:fs";
const elements=new Map();
globalThis.document={
  getElementById(id){
    if(!elements.has(id)) elements.set(id,{innerHTML:"",textContent:"",setAttribute(){},addEventListener(){}});
    return elements.get(id);
  }
};
render();
const html=Object.fromEntries([...elements].filter(([,el])=>el.innerHTML).map(([id,el])=>[id,el.innerHTML]));
for(const [id,value] of Object.entries(html)) {
  if(!value.trim()) throw new Error("Empty section: "+id);
}
writeFileSync(new URL("./rendered-sections.json",import.meta.url),JSON.stringify(html));
