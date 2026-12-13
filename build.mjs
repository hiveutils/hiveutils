// Joins src/ into one page. `node build.mjs` writes dist/, the only thing that gets published.
import {readFileSync,writeFileSync,mkdirSync,cpSync,rmSync} from "node:fs";
import {Script} from "node:vm";

const read=p=>readFileSync(new URL(p,import.meta.url),"utf8");
// order matters: the scripts share one scope, and later files use what earlier ones define
const CSS=["fonts","base","desktop","small-screens","optimise","decor","amulets","tour","home","rarity","share","cine","scan"];
const JS=["data","art","rules","board","panels","menu","lines","input","skinart","decor","amulet-data","amulets","share","optimise","cine","scan","demo","home","tour","count"];

const css=CSS.map(n=>read(`src/css/${n}.css`)).join("");
const js=JS.map(n=>read(`src/js/${n}.js`)).join("");
new Script(js); // stops the build on a syntax error
const shell=read("src/page.html"),slot=/\/\/@js\r?\n/; // either line ending: Git on Windows checks files out with CRLF
if(!shell.includes("/*@css*/")||!slot.test(shell))throw new Error("src/page.html has lost its /*@css*/ or //@js marker");
const page=shell.replace("/*@css*/",()=>css).replace(slot,()=>js);

const dist=new URL("dist/",import.meta.url);
rmSync(dist,{recursive:true,force:true});
mkdirSync(dist);
cpSync(new URL("public/",import.meta.url),dist,{recursive:true});
writeFileSync(new URL("index.html",dist),page);
console.log(`dist/index.html ${(page.length/1024).toFixed(1)} KB`);
