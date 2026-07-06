// check if theres local storage color option 
let maincolors = localStorage.getItem("color_option");

if(maincolors !==null) {
    // console.log('local storage is not empy you can set it on rot now');
    // console.log(localStorage.getItem("color_option"));

    document.documentElement.style.setProperty('--main-color', maincolors);

            // romove active from all color list itme
            document.querySelectorAll(".colors-list li").forEach(Element => {
                Element.classList.remove("active");

                            //add actove class on element with data color === local storage item
                            if(Element.dataset.color ===maincolors){
                                //add active class
                                Element.classList.add("active");
                            };
            });

}

// 

// background option
let backgroundOption = true;

//variable to control the background interval
let backgroundinterval;

// tooggle spin class on icon
document.querySelector(".toggle-settings .fa-gear").onclick = function(){

    //toggle class fa-spain for rotation on self
    this.classList.toggle("fa-spin");
    
//toggle class open main setting box
    document.querySelector(".setting-box").classList.toggle("open");

};

//swith colors
const colorsli = document.querySelectorAll(".colors-list li");

//loop on all list items
colorsli.forEach(li => {

    // click on every list items 
    li.addEventListener("click", (e) =>{

        

        //set color on root
        document.documentElement.style.setProperty('--main-color',e.target.dataset.color);

            //set color on local storage 
            localStorage.setItem("color_option", e.target.dataset.color);

            // romove active from all childrens
            e.target.parentElement.querySelectorAll(".active").forEach(Element =>{
                 
                Element.classList.remove("active");
            });


            //add active class on self
            e.target.classList.add("active"); 


    });

});



//swith  random background option
const randombackgroundEl = document.querySelectorAll(".random-backgrounds span");

//loop on all all spans
randombackgroundEl.forEach(span => {

    // click on every span
    span.addEventListener("click", (e) =>{

            // romove active from all childrens
            e.target.parentElement.querySelectorAll(".active").forEach(Element =>{
                 
                Element.classList.remove("active");
            });


            //add active class on self
            e.target.classList.add("active"); 

            if(e.target.dataset.background === 'yes' ) {

                backgroundoption = true;

                randomimgs();

            } else {

                backgroundoption = false;

                clearInterval(backgroundinterval);

        } 


    });

});

//select landing page element
let landingpage = document.querySelector(".landing-page");
//get array of imgs
let imgsArray = ["01.jpg.jpg", "02.jpg.jpg", "03.jpg.jpg", "04.jpg.jpg", "05.jpg.jpg"];

// fubction to randomize imgs 
function randomimgs(){

    if(backgroundoption === true)  {

        backgroundinterval = setInterval(() => {
            //     //get random number
                let randomnumber = Math.floor(Math.random() * imgsArray.length);
                //change background imgurl
                landingpage.style.backgroundImage = 'url("imgs/'+imgsArray[randomnumber] + '")'; 
            },10000);

    }
}

randomimgs();

//select skills selector
let ourskills = document.querySelector(".skills");

window.onscroll = function () {

     //skills  offset  top 
     let skillsOffsetTop = ourskills.offsetTop;

    // skills outer height
    let skillsOuterHeight = ourskills.offsetHeight;

    // window height
    let windowHeight = this.innerHeight;


    //window scrolltop 
    let windowScrollTop = this.pageYOffset;

if (windowScrollTop > (skillsOffsetTop + skillsOuterHeight - windowHeight)) {

    let allskills = document.querySelectorAll(".skill-box .skill-progress span");

    allskills.forEach(skill => {
       

    });

}

};
































