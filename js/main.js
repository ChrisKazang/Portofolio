const header = document.querySelector(".header");
let lastScrollY =0;
window.addEventListener(
    "scroll",
    ()=>{
        console.log("je scroll");
        console.log(header);
        if(window.scrollY>lastScrollY){
            header.classList.add("hide");
        } else{
            header.classList.remove("hide")
        }
        lastScrollY=window.scrollY;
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
sections.forEach(section=>{
    observer.observe(section);
});
