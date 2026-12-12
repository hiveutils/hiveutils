// Builds, then makes the public site repository match dist/ exactly.
import {execFileSync} from "node:child_process";
import {cpSync,mkdtempSync,readdirSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";

await import("./build.mjs");

const SITE="https://github.com/hiveutils/hiveutils.github.io.git";
const WHO=["-c","user.name=GrandDom","-c","user.email=noreply@hiveutils.github.io"];
const here=fileURLToPath(new URL(".",import.meta.url));
const site=mkdtempSync(join(tmpdir(),"hiveutils-site-"));
const git=(args,cwd=site)=>execFileSync("git",args,{cwd,encoding:"utf8"}).trim();

git(["clone","--quiet","--depth","1",SITE,site],here);
for(const f of readdirSync(site))if(f!==".git")rmSync(join(site,f),{recursive:true,force:true});
cpSync(join(here,"dist"),site,{recursive:true});
git(["add","-A"]);
if(git(["status","--porcelain"])){
  const message=process.argv[2]||"Update site";
  git([...WHO,"commit","--quiet","-m",message]);
  git(["push","--quiet","origin","main"]);
  console.log("published "+git(["rev-parse","--short","HEAD"]));
}else console.log("site already up to date");
rmSync(site,{recursive:true,force:true});
