/* The home screen lies over the builder, which is already loaded underneath. A shared hive link skips it. */
$("homelogo").src=document.querySelector(".brand img").src;
$("gobuild").onclick=()=>$("home").close();
const showHome=()=>{drop();panels();draw();sheet();$("home").showModal();$("gobuild").focus()};
/* the Home button under the logo is the way back */
$("homebtn").onclick=showHome;
/* it greets a first visit; after that a reload stays on the hive */
let beenIn=false;try{beenIn=!!localStorage.getItem("home")}catch(e){}
$("home").addEventListener("close",()=>{try{localStorage.setItem("home","1")}catch(e){}});
if(!CAME_ON_LINK&&!beenIn)showHome();
