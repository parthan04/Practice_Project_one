document.addEventListener("DOMContentLoaded",function() {
    // for hamburger

    const hamburger = document.querySelector('.hamburger');
    const header = document.querySelector('.main-header');

    hamburger.addEventListener('click',()=>{
    header.classList.toggle('active');
    });

    // for swiper 

    const swiper = new Swiper(".mySwiper",{
        slidesPerView:5,
        spaceBetween:30,
        loop:true,
        // autoplay:{
        //     delay:2500,
        //     disableOnInteraction:false,
        // },
        navigation:{
            nextEl:'.custom-next',
            prevEl:'.custom-prev'
        },
        breakpoints: {
            1024: {
            slidesPerView: 5,
            },
            768: {
                slidesPerView: 4,
            },
            480: {
                slidesPerView: 4,
            },
            0: {
                slidesPerView: 1,
            },
            },
        });


    // for Category filter 

    const categorybutton = document.querySelectorAll(".cate-item");
    const slides = document.querySelectorAll(".cate-slide");

    categorybutton.forEach((button) => {
        button.addEventListener("click",(e) => {
            e.preventDefault();
            const selectedCategory = button.dataset.category;

            categorybutton.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");


            slides.forEach(slide =>{
                const category = slide.dataset.category;
                if(selectedCategory === "all" || category === selectedCategory){
                    slide.classList.remove("hidden")
                } else {
                    slide.classList.add("hidden")
                }
            });
            swiper.update();
        });
    });

    const SwiperFeat = new Swiper(".MySwipe",{
        slidesPerView:5,
        spaceBetween:30,
        loop:true,
        // autoplay:{
        //     delay:2500,
        //     disableOnInteraction:false,
        // },
        navigation:{
            nextEl:'.feat-next',
            prevEl:'.feat-prev'
        },
        breakpoints: {
            1024: {
            slidesPerView: 5,
            },
            768: {
                slidesPerView: 4,
            },
            480: {
                slidesPerView: 4,
            },
            0: {
                slidesPerView: 1,
            },
            },
    });
    
        // for Featured Product filter 

    const FeaturedButton = document.querySelectorAll(".feat-item");
    const FeatSlides = document.querySelectorAll(".feat-slide");

    FeaturedButton.forEach((button) => {
        button.addEventListener("click",(e)=>{
            e.preventDefault();
            const selectedFeatured = button.dataset.category;

            FeaturedButton.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");


            FeatSlides.forEach((slide) =>{
                const category = slide.dataset.category;
                if(selectedFeatured === "all" || category === selectedFeatured){
                    slide.classList.remove("hidden")
                } else {
                    slide.classList.add("hidden")
                }
            });
            SwiperFeat.update();
        });
    });

    // for timer 

        let timeLeft = 48 * 60 * 60;

    const timerDisplay = document.getElementById("timer");
    const countdown = setInterval(() => {
    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;

    const formatted =
    `${hours.toString().padStart(2, "0")}:` +
    `${minutes.toString().padStart(2, "0")}:` +
    `${seconds.toString().padStart(2, "0")}`;

    timerDisplay.textContent = formatted;

    timeLeft--;

    if (timeLeft < 0) {
    clearInterval(countdown);
    timerDisplay.textContent = "TIME UP!";
    timerDisplay.style.color = "red";
    }
    }, 1000);

});