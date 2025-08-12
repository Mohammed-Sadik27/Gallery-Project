// get elements :
const gallery=document.querySelector(".gallery");
const lightBox=document.querySelector("#lightBox");
const prevBtn=document.querySelector(".prev");
const nextBtn=document.querySelector(".next");
const lightBoxClose=document.querySelector("#lightBoxClose");
const allBtn=document.querySelector("#all");
const natureBtn=document.querySelector("#nature");
const animalbtn=document.querySelector("#animals");
const citiesBtn=document.querySelector("#cities")
const lightBox_img=document.querySelector(".lightBox_img");
// End get elements :

// Add a action for button : nature,animal,cities and All :
natureBtn.addEventListener("click",()=>{
    gallery.innerHTML="";
    allBtn.classList.remove("active");
    natureBtn.classList.add("active")
    animalbtn.classList.remove("active");
    citiesBtn.classList.remove("active");
    prevBtn.classList.add("hidden")
    nextBtn.classList.add("hidden")
    images.nature.forEach(src=>{
        const img=document.createElement('img');
        img.src=src;
        img.classList.add("image");
        gallery.appendChild(img);
    })
})
animalbtn.addEventListener("click",()=>{
    gallery.innerHTML="";
    allBtn.classList.remove("active");
    natureBtn.classList.remove("active")
    animalbtn.classList.add("active");
    citiesBtn.classList.remove("active");
    images.animals.forEach(src=>{
        const img=document.createElement('img');
        img.src=src;
        img.classList.add("image");
        gallery.appendChild(img);
    })
})
citiesBtn.addEventListener("click",()=>{
    gallery.innerHTML="";
    allBtn.classList.remove("active");
    natureBtn.classList.remove("active")
    animalbtn.classList.remove("active");
    citiesBtn.classList.add("active");
    images.cities.forEach(src=>{
        const img=document.createElement('img');
        img.src=src;
        img.classList.add("image");
        gallery.appendChild(img);
    })
})
allBtn.addEventListener("click",()=>{
    allBtn.classList.add("active");
    natureBtn.classList.remove("active")
    animalbtn.classList.remove("active");
    citiesBtn.classList.remove("active");
     prevBtn.classList.remove("hide")
    nextBtn.classList.remove("hide")
    gallery.innerHTML='<img src="./images/nature/img6.jpeg" class="image"><img src="./images/nature/img1.jpeg" class="image"><img src="./images/cities/img7.jpeg" class="image"><img src="./images/nature/img8.jpeg" class="image"><img src="./images/animals/img6.jpeg" class="image"><img src="./images/cities/img1.jpeg" class="image"><img src="./images/animals/img5.jpeg" class="image"><img src="./images/nature/img7.jpeg" class="image"><img src="./images/animals/img1.jpeg" class="image"></img>'
})

// End Add a action for button : nature,animal,cities and All

const numberOfimages=9; // number of images that will display in the page 
let currentPage=0; 

function renderGallery(){ // Define this function renderGallery that will add images to gallery.
    gallery.innerHTML="";

    const start = currentPage*numberOfimages;
    const end = start + numberOfimages;
    const pageImages=allImages.slice(start,end);
    pageImages.forEach(src=> {
        const img=document.createElement("img");
        img.src=src;
        img.className="image";
        img.onclick=()=>displayLightBox(src);
        gallery.appendChild(img);
        });
       
    
}

nextBtn.addEventListener("click",()=>{
    if((currentPage +1)*numberOfimages < allImages.length){ // Check if the number of images displayed are less than the number of images that we have un our list.
        currentPage++;
        renderGallery()
    }
})
prevBtn.addEventListener("click",()=>{
    if(currentPage >0){
        currentPage--;
        renderGallery()
    }
})

function displayLightBox(src){ // define the function displayLightBox 
    lightBox_img.src=src;
    lightBox.style.display="block";
    lightBoxClose.style.display="flex";

}

lightBoxClose.addEventListener("click",()=>{
    lightBox.style.display="none"
})
renderGallery();





