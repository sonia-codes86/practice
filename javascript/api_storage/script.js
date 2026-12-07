const list=document.getElementById("userList");
const remove=document.getElementById("refreshBtn")
function renderUser(users){
    list.innerHTML="";
    users.forEach((u) => {
        const li=document.createElement("li");
        li.textContent=`${u.name} - ${u.email}`;
        list.appendChild(li);

    });

}

async function fetchUser() {
    try{
        const respons=await fetch("https://jsonplaceholder.typicode.com/users");
        if (!respons.ok){
            throw new Error("server error")
        }
        const data= await respons.json();
        return data.map((u) =>({name:u.name , email:u.email}) );
    }
    catch (error){
        list.textContent="somthing went wrong"
        return [];
    }
}

 async function loadUsers(){
    const saved=localStorage.getItem("users");
    if (saved){
        renderUser(JSON.parse(saved));
    }
    else{
        const users= await fetchUser();
        if (users.length>0){
            localStorage.setItem("users",JSON.stringify(users));
            renderUser(users);
        }
    }
}

remove.addEventListener("click",() =>{
    localStorage.removeItem("users");
    list.innerHTML="";
    loadUsers();
});
loadUsers();