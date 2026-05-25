const button=document.getElementById("space-button");
const explosion= document.getElementById("explosion");

button.addEventListener("click", () => {

    button.classList.add("explode");

    for (let i=0; i<550;i++){
        const star =document.createElement("span");

        star.classList.add("falling-stars");

        star.style.left=button.offsetLeft +button.offsetWidth/2+ "px";
        star.style.top=button.offsetTop+ button.offsetHeight/2 + "px"

        star.style.setProperty("--x", `${Math.random()*1600 - 800}px`);
        star.style.setProperty("--y", `${Math.random()*1200 - 600}px`);
        star.style.setProperty("--delay", `${Math.random() *0.3}s`);
        star.style.setProperty("--size", `${Math.random()*4 +2}px`);

        explosion.appendChild(star);

        setTimeout(() => {
            star.remove();
        },2500);
       
    }

    setTimeout(()=>{
        button.classList.remove("explode");
    },1200);

    setTimeout(()=>{
        window.location.href="index2.html";
    },2300);
});