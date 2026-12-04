// async function getUsers() {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");
//     const users = await response.json();
    
//     const list= document.getElementById("userList");
//     users.forEach((u) => {
//         const li =document.createElement("li");
//         li.textContent = `${u.name} - ${u.email}`;
//         list.appendChild(li);
        
//     });
    
// }
// getUsers();

// const numbers=[1,2,3,4,5,6];
// const double = numbers.map((n)=> n*3);
// console.log(double);

// const evens= numbers.filter((n) => n%2===0);
// console.log(evens);

// const double_even= numbers.filter((n) => n%2===0).map((n) => n*n);
// console.log(double_even);

// localStorage.setItem("name","sonia");
// const name=localStorage.getItem("name");
// console.log(name);

// const languges=["html","css","js"];
// localStorage.setItem("languges",JSON.stringify(languges));
// const langs=JSON.parse(localStorage.getItem("languges"));
// console.log(langs);

// async function getUsers() {
//     const response= await fetch("https://jsonplaceholder.typicode.com/users");
//     const users= await response.json();

//     const list=document.getElementById("userList");
//     users.forEach((u) => {
//         const li = document.createElement("li");
//         li.textContent=`${u.name} - ${u.email}`;
//         list.appendChild(li);
        
//     });
    
// }
// getUsers();

// async function getposts() {
//     const respnse2=await fetch ("https://jsonplaceholder.typicode.com/posts")
//     const posts= await respnse2.json();

//     const list2=document.getElementById("titleList");
//     posts.slice(0,5).forEach((p) => {
//         const li =document.createElement("li");
//         li.textContent=p.title;
//         list2.appendChild(li);
//     });
    
// }
// getposts();
const searchInput=document.getElementById("searchInput");
const list= document.getElementById("userList");
let allUsers=[];

function renderUsers(users) {
    list.innerHTML="";
    users.forEach((u) => {
        const li= document.createElement("li");
        li.textContent=`${u.name} - ${u.email}`;
        list.appendChild(li);
    });
}

async function getUsers() {
    try{
        const response= await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok){
            throw new Error("Server Error");
        }
        allUsers=await response.json();
        renderUsers(allUsers);
    }
    catch(error){
        list.textContent="something went wrong";
    }
}
getUsers();
searchInput.addEventListener("input",() =>{
    const text = searchInput.value.toLowerCase();
     const filtred= allUsers.filter((u) =>u.name.toLowerCase().includes(text));

     renderUsers(filtred);
});