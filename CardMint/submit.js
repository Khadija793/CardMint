let input=document.querySelectorAll("input");
let form=document.querySelector("form");
let main=document.querySelector("#main");
form.addEventListener("submit",function(e){
    e.preventDefault();
    // Trim and validate inputs
    let imageUrl = input[0].value.trim();
    let name = input[1].value.trim();
    let detail = input[2].value.trim();

    if (!imageUrl || !name || !detail) {
        alert("Please fill out all fields before submitting.");
        return;
    }
       let card=document.createElement("div");
       card.classList.add("card","profile");
         let img = document.createElement("img");
         img.src = input[0].value; 
         img.alt = "User image";
         
         let h3=document.createElement("h3");   
            h3.textContent=input[1].value;
              
         let p=document.createElement("p");
            p.textContent=input[2].value;
                
        card.appendChild(img);  
        card.appendChild(h3);
        card.appendChild(p);
       main.appendChild(card);
       form.reset();


})