let titre = document.getElementById("titre");

let tlg_cv = document.getElementById("tlg_cv");
tlg_cv.addEventListener(
    "click",
    function(){
        alert("Bientôt disponible");
    }
);

let flutter = document.getElementById("btn_fl");
let dart = document.getElementById("btn_dt");
let div_flutter = document.getElementById("fl_btn");
div_flutter.addEventListener(
    "mouseover",
    function(){
        flutter.style.transition="0.3s";
        flutter.textContent="Flutter";
    }
);

div_flutter.addEventListener(
    "mouseout",
    function(){
        flutter.textContent=" ";
    }
);

let page = document.getElementById("page");
let header = document.getElementById("header");
page.addEventListener(
    "scroll",
    function(){
        header.style.display="none";
    }
);