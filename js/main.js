const items = document.querySelectorAll(".nav_bar li");

items.forEach(item=>{
    const label = item.querySelector(".label");
    const icon = item.querySelector("i")
    item.addEventListener(
        "mouseenter",
        ()=>{
            const largeurTexte = label.offsetWidth;
            const largeurIcone = getBoundingClientReact(icon).width;
            console.log( "texte : ",largeurTexte);
            console.log("Icon : ",largeurIcone);
        }
    );
    

});
