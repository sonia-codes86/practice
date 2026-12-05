let allPosts=[]
let visibleCount=5;
const list=document.getElementById("postList");
const load=document.getElementById("loadMore");

function renderPosts(){
    list.innerHTML="";
    allPosts.slice(0,visibleCount).forEach((p) => {
        const li=document.createElement("li");
        li.textContent=p.title
        list.appendChild(li);
    }); 

    if (visibleCount>=allPosts.length){
        load.style.display="none"
    }
}

async function getposts() {
    try{
        const response= await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!response.ok){
            throw new Error("server error")
        }
        allPosts=await response.json();
        renderPosts();
    }
    catch(error){
        list.textContent="something went wrong"
    }
    
}
getposts();


load.addEventListener("click",() => {
    visibleCount+=5;
    renderPosts();

});