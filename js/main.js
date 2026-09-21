const theme = window.matchMedia('(prefers-color-sheme:dark)');


//Montrer et cacher la barre de recherche
const header = document.querySelector(".header");
let lastScrollY = 0;
window.addEventListener(
    "scroll",
    ()=>{
        if(window.scrollY>lastScrollY){
            header.classList.add("hide");
            header.classList.remove("fondHeader");
        } else if(window.scrollY<lastScrollY&&window.scrollY>0){
            header.classList.remove("hide");
            header.classList.add("fondHeader");
        } else if(window.scrollY===0){
            header.classList.remove("fondHeader");
            header.classList.remove("hide");
        }
        lastScrollY = window.scrollY;
    }
)

//navbar active
const sections = document.querySelectorAll("section");
const nav_link = document.querySelectorAll(".nav_bar a");
const options ={threshold : 0.4};
    
const observer = new IntersectionObserver(
    (entries)=>{
        entries.forEach(
            entry=>{
                if(entry.isIntersecting){
                    nav_link.forEach(
                        link=>{
                            link.classList.remove("active");
                        }
                    );
                    const active_link = document.querySelector(`.nav_bar a[href ="#${entry.target.id}"]`);
                    if(active_link){
                        active_link.classList.add("active");
                    }
                }
            }
        )
    },
    options
)
sections.forEach(
    section =>{
        observer.observe(section);
    }
);

