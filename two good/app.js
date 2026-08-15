
function playbtn(){
let videoContenar = document.querySelector(".video-continer");
let play = document.querySelector(".play");

videoContenar.addEventListener("mouseenter", function () {
    gsap.to(play, {
        scale: 1,
        opacity: 1
    });
});

videoContenar.addEventListener("mousemove", function (dets) {
    gsap.to(play, {
        left: dets.x - 70,
        top: dets.y - 70
    });
});

videoContenar.addEventListener("mouseleave", function () {
    gsap.to(play, {
        scale: 0,
        opacity: 0
    });
});
}
playbtn()
function headereffect(){
    gsap.from(".page1 h1",{
    y:90,
    opacity:0,
    delay:0.5,
    duration:0.9,
    stagger:0.3
})
}
headereffect()

function videoeffect(){
    gsap.from(".page1 .video-continer video ",{
     scale:0.5,
    opacity:0,
    delay:1.5,
    duration:0.9,
    scrollTrigger: {
    trigger: ".video-continer",
    start: "top 80%",
    toggleActions: "play none none reverse"
}
  
})

}
videoeffect()

// page2 h1 effect
function usEffect(){
    gsap.from(".page2 h1",{
    y:80,
    opacity:0,
    delay:0.5,
    duration:0.5,
    stagger:0.2,
    scrollTrigger: {
            trigger: ".page2 h1",
            start: "top 90%",
            end: "top 50%",
            scrub: 1
    }
})
}  
usEffect();
 
function minieffect(){
    const shopContainer = document.getElementById('shopContainer');
        const shopBtn = document.getElementById('shopBtn');
        const closeBtn = document.getElementById('closeBtn');

        shopBtn.addEventListener('mouseover', (e) => {
            e.stopPropagation(); // क्लिक को बाहर जाने से रोकता है
            shopContainer.classList.toggle('active');
        });

        
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            shopContainer.classList.remove('active');
        });

        document.addEventListener('click', (e) => {
            if (!shopContainer.contains(e.target)) {
                shopContainer.classList.remove('active');
            }
        });
     
}
minieffect()

function mouseover(){
    let play = document.querySelector("#play");
let mainContener = document.querySelectorAll(".product-items");

mainContener.forEach(function (item) {

    item.addEventListener("mouseenter", function () {
        gsap.to(play, {
            scale: 1,
            opacity: 1
        });
    });

    item.addEventListener("mousemove", function (dets) {
        gsap.to(play, {
             transform: 'translate(-50%,-50%)',
            left: dets.clientX,
            top: dets.clientY,
            duration: 0.3
        });
    });

    item.addEventListener("mouseleave", function () {
        gsap.to(play, {
            scale: 0,
            opacity: 0
        });
    });

});
}
mouseover()
 
function scolller(){
    gsap.to("header .atag-i a ", {
    transform: "translateY(-100%)",
    opacity:"0",
    scrollTrigger: {
        trigger: "header",
        scroller: "body",
        start: "top -5",
        end: "top -5%",
        scrub: true
    }
});

}
scolller();

function unicon(){
    let checkbox = document.querySelector("#first-box");
let checkbox2 = document.querySelector("#second-box");
let checkbox3 = document.querySelector("#thired-box");
let checkbox4 = document.querySelector("#forth-box");
let checkbox5 = document.querySelector("#fifth-box");

let firstdiv = document.querySelector("#first-div");
let seconddiv = document.querySelector("#second-div");
let thireddiv = document.querySelector("#thired-div");
let forthdiv = document.querySelector("#forth-div");
let fifthdiv = document.querySelector("#fifth-div");

checkbox.addEventListener("change", function () {

    if (checkbox.checked) {
        checkbox2.checked = false;
        checkbox3.checked = false;
        checkbox4.checked = false;
        checkbox5.checked = false;

        firstdiv.style.scale = "1";
        seconddiv.style.scale = "0";
        thireddiv.style.scale = "0";
        forthdiv.style.scale = "0";
        fifthdiv.style.scale = "0";
    } else {
        firstdiv.style.scale = "1";
    }

});


checkbox2.addEventListener("change", function () {

    if (checkbox2.checked) {
        checkbox.checked = false;
        checkbox3.checked = false;
         checkbox4.checked = false;
        checkbox5.checked = false;

        firstdiv.style.scale = "0";
        seconddiv.style.scale = "1";
        thireddiv.style.scale = "0";
         forthdiv.style.scale = "0";
        fifthdiv.style.scale = "0";
        
    } else {
        seconddiv.style.scale = "0";
    }

});


checkbox3.addEventListener("change", function () {

    if (checkbox3.checked) {
        checkbox.checked = false;
        checkbox2.checked = false;
         checkbox4.checked = false;
        checkbox5.checked = false;

        firstdiv.style.scale = "0";
        seconddiv.style.scale = "0";
        thireddiv.style.scale = "1";
         forthdiv.style.scale = "0";
        fifthdiv.style.scale = "0";
    } else {
        thireddiv.style.scale = "0";
    }

});
checkbox4.addEventListener("change",function(){
    if(checkbox4.checked){
        checkbox.checked = false;
        checkbox2.checked = false;
        checkbox3.checked= false;
         checkbox5.checked = false;

        firstdiv.style.scale = "0";
        seconddiv.style.scale = "0";
        thireddiv.style.scale = "0";
        forthdiv.style.scale ="1"
         fifthdiv.style.scale = "0";
    }
    else {
        forthdiv.style.scale = "0";
    }
})

checkbox5.addEventListener("change",function(){
    if(checkbox5.checked){
        checkbox.checked = false;
        checkbox2.checked = false;
        checkbox3.checked= false;
        checkbox4.checked= false;

        firstdiv.style.scale = "0";
        seconddiv.style.scale = "0";
        thireddiv.style.scale = "0";
        forthdiv.style.scale ="0"
        fifthdiv.style.scale ="1"
    }
    else {
          fifthdiv.style.scale ="0"    
    }
})
}
unicon()



let singup = document.querySelector("#singup");
let form = document.querySelector("#formed");

singup.addEventListener("click", function () {
    form.style.opacity = "1";
    form.style.visibility = "visible";
    
});

