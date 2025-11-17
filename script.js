
let body=document.querySelector("body")
let main=document.querySelector("main")

let arr=[{
    pic:"https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
    name:"Nazi mea",
    quote:"Small steps every day lead to big results."
},{
    pic:"https://plus.unsplash.com/premium_photo-1672239496290-5061cfee7ebb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWVufGVufDB8fDB8fHww",
    name:"Jimmeie Larthur",
    quote:"Life begins at the end of your comfort zone."
},
{
    pic:"https://images.unsplash.com/photo-1492288991661-058aa541ff43?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1lbnxlbnwwfHwwfHx8MA%3D%3D",
    name:"Dabel Json",
    quote:"Kill them with success, bury them with a smile."
},
{
    pic:"https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fG1lbnxlbnwwfHwwfHx8MA%3D%3D",
    name:"Jonas Kakarato",
    quote:"Prove yourself to yourself, not to others."
}
,{
    pic:"https://images.unsplash.com/photo-1481437642641-2f0ae875f836?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fG1lbnxlbnwwfHwwfHx8MA%3D%3D",
    name:"Tim Marshall",
    quote:"Hustle until your haters ask if you’re hiring."
},
{
    pic:"https://images.unsplash.com/photo-1599454100519-c40d68b6d951?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c3VuZGV0fGVufDB8fDB8fHww",
    name:"Heshan Perara",
    quote:"When you give up, that's when the game is over."
},
{
    pic:"https://plus.unsplash.com/premium_photo-1673292293042-cafd9c8a3ab3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmF0dXJlfGVufDB8fDB8fHww",
    name:"Dario Brahmanao",
    quote:"Power comes in response to a need, not a desire"
},
{
    pic:"https://plus.unsplash.com/premium_photo-1669725687221-6fe12c2da6b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d2lsZGxpZmV8ZW58MHx8MHx8fDA%3D",
    name:"Pieree Lomas",
    quote:"I'm not running away. I'm just moving forward in a different direction."
},
{
    pic:"https://images.unsplash.com/photo-1554710869-95f3df6a3197?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG5lcGFsfGVufDB8fDB8fHww",
    name:'Tommas Tartes',
    quote:"The moment you think of giving up, remember why you started."
},
{
    pic:"https://plus.unsplash.com/premium_photo-1666700698946-fbf7baa0134a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YW5pbWV8ZW58MHx8MHx8fDA%3D",
    name:"Rapheal Lopes",
    quote:"Sometimes, the brightest lights cast the darkest shadows."
},
{
    pic:"https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YW5pbWV8ZW58MHx8MHx8fDA%3D",
    name:"Gracia Dharma",
    quote:"Even if you’re weak, there’s a place for you to shine."
},
{
    pic:"https://images.unsplash.com/photo-1590796583326-afd3bb20d22d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGFuaW1lfGVufDB8fDB8fHww",
    name:"Samuel Barner",
    quote:"Being weak is nothing to be ashamed of… staying weak is."
}

]




document.addEventListener("click",function(e){

let random=arr[Math.floor(Math.random()*arr.length)]

    // Main container
const main = document.querySelector("main");

// Create card
const card = document.createElement("div");
card.className = "cards";

// Create name-tag
const nameTag = document.createElement("div");
nameTag.className = "name-tag";

// Profile Image
const img = document.createElement("img");
img.src = random.pic;
img.alt = "profile";

// Username
const username = document.createElement("h4");
username.textContent = random.name;

// Add image + username to name-tag
nameTag.appendChild(img);
nameTag.appendChild(username);

// Description
const desc = document.createElement("h6");
desc.textContent =random.quote;

// Add name-tag + desc to card
card.appendChild(nameTag);
card.appendChild(desc);



// let dot=document.createElement("div")
// dot.classList.add("div")
card.style.position="absolute"

card.style.left=e.pageX+"px"    
card.style.top=e.pageY+"px"   

document.body.append(card)



})


