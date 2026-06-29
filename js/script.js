// ==========================================
// SELECTORS
// ==========================================

const header = document.querySelector("header");

const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");

const navItems = document.querySelectorAll(".nav-links a");

const backToTop = document.getElementById("backToTop");

const themeToggle = document.getElementById("theme-toggle");

const sections = document.querySelectorAll("section");

const skillBars = document.querySelectorAll(".progress-bar");

const loader = document.getElementById("loader");

// ==========================================
// LOADER
// ==========================================

// Sound Effect for toggling dark mode
const toggleSound = new Audio("assets/sounds/clickSoft.mp3");

toggleSound.volume = 0.4;



window.addEventListener("load", () => {

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },500);

    }

});

// ==========================================
// STICKY NAVBAR
// ==========================================

window.addEventListener("scroll", () => {

    if(window.scrollY > 40){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});

// ==========================================
// MOBILE MENU
// ==========================================

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// ==========================================
// ACTIVE NAVIGATION
// ==========================================

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 140;

        const height = section.offsetHeight;

        if(window.scrollY >= top){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

// ==========================================
// BACK TO TOP
// ==========================================

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        backToTop.style.display = "block";

    }

    else{

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ==========================================
// DARK MODE
// ==========================================

const icon = themeToggle.querySelector("i");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark");

    icon.classList.remove("fa-moon");

    icon.classList.add("fa-sun");

}

themeToggle.addEventListener("click", () => {

    toggleSound.currentTime = 0;
    toggleSound.play();

    icon.style.transform = "rotate(360deg)";

    setTimeout(() => {

        icon.style.transform = "rotate(0deg)";

    },400);

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        icon.classList.replace("fa-moon","fa-sun");

    }

    else{

        localStorage.setItem("theme","light");

        icon.classList.replace("fa-sun","fa-moon");

    }

});
// ==========================================
// SCROLL REVEAL
// ==========================================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

document.querySelectorAll(

".about-card,.skill-card,.service-card,.project-card,.resume-card,.certificate-card,.contact-card"

).forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

// ==========================================
// SKILL BAR ANIMATION
// ==========================================

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.animation = "fillBar 2s ease forwards";

        }

    });

},{
    threshold:.4
});

skillBars.forEach(bar=>{

    skillObserver.observe(bar);

});

// ==========================================
// ELITE SKILLS DECK DEALING ANIMATION
// ==========================================

const skillsDeck = document.getElementById("skillsDeck");
const progressBars = document.querySelectorAll(".skill-card .progress-bar");

if (skillsDeck) {
    skillsDeck.addEventListener("click", () => {
        // Toggle the deck states
        const isSpread = skillsDeck.classList.toggle("spread");
        skillsDeck.classList.toggle("stacked", !isSpread);

        // Handle the progress bar fills based on the state
        progressBars.forEach(bar => {
            if (isSpread) {
                // Wait for the cards to fly out (600ms) before filling the bars
                setTimeout(() => {
                    const targetWidth = bar.getAttribute("data-width");
                    bar.style.width = targetWidth;
                }, 600);
            } else {
                // Instantly remove progress if they stack it back up
                bar.style.width = "0";
            }
        });
    });
}