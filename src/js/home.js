/* The home screen lies over the builder, which is already loaded underneath. A shared hive link skips it. */
$("homelogo").src=document.querySelector(".brand img").src;
$("gobuild").onclick=()=>$("home").close();
const showHome=()=>{drop();panels();draw();sheet();$("home").showModal();$("gobuild").focus()};
/* the Home button under the logo is the way back */
$("homebtn").onclick=showHome;
if(!CAME_ON_LINK)showHome();
