document.addEventListener('DOMContentLoaded', () => {
    const dotWrappers = document.querySelectorAll('#pagination-nav > div.flex.items-center');
    const swiper = new Swiper('.slider-swiper', {
        direction: 'horizontal',
        loop: false,
        speed: 2000,
        autoplay: {
            delay: 1200,
            disableOnInteraction: false,
        },
        slidesPerView: 1,
        initialSlide: 2,
    });
    const updatePagination = (activeIndex) => {
        document.querySelectorAll('.dot').forEach(dot => {
            dot.classList.remove('active', 'button-active');
            dot.querySelector('.label').textContent = '';
        });
        const activeDotWrapper = dotWrappers[activeIndex];
        if (activeDotWrapper) {
            const dot = activeDotWrapper.querySelector('.dot');
            const labelText = activeDotWrapper.getAttribute('data-label');
            dot.classList.add('active', 'button-active');
            dot.querySelector('.label').textContent = labelText;
        }
    };
    swiper.on('slideChange', () => {
        updatePagination(swiper.activeIndex);
    });
    dotWrappers.forEach((wrapper, index) => {
        wrapper.addEventListener('click', () => {
            swiper.slideTo(index);
        });
    });
    updatePagination(swiper.activeIndex);



    function getRealActiveSlide(swiper) {
        return swiper.el.querySelector(
            `.swiper-slide[data-swiper-slide-index="${swiper.realIndex}"]`
        );
    }

    function animateSlide(slide) {
        const heading = slide.querySelector('[data-animate-item="heading"]');
        const items = slide.querySelectorAll('[data-animate-item="item"]');

        // Reset previous states
        gsap.killTweensOf([heading, items]);

        // ---- H2 SplitText animation ----
        if (heading) {
            const split = new SplitText(heading, {
                type: "chars",
            });

            gsap.fromTo(
                split.chars,
                {
                    y: 100,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    ease: "back",
                    stagger: 0.04
                }
            );
        }

        // ---- Fade-up for p + a ----
        if (items.length) {
            gsap.fromTo(
                items,
                {
                    y: 80,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.9,
                    ease: "power3.out",
                    stagger: 0.15,
                    delay: 0.6
                }
            );
        }
    }

    const heroSwiper = new Swiper(".hero-swiper", {
        loop: true,
        speed: 1200,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },
        navigation: {
            nextEl: ".nav-next-btn",
            prevEl: ".nav-prev-btn"
        },
        on: {
            init(swiper) {
                const slide = getRealActiveSlide(swiper);
                animateSlide(slide);
            },
            slideChangeTransitionStart(swiper) {
                const slide = getRealActiveSlide(swiper);
                animateSlide(slide);
            }
        }
    });


    const ctaSwiper = new Swiper('.Cta-swiper', {

        loop: true,
        speed: 1200,
        autoplay: {
            delay: 1000,
            disableOnInteraction: false
        },
        navigation: {
            nextEl: '.custom-button-next',
            prevEl: '.custom-button-prev',
        }
    });
    const linearSwiper = new Swiper(".linear-swiper", {
        loop: true,
        slidesPerView: 3,
        spaceBetween: 20,


        speed: 2000,               // controls continuous speed
        autoplay: {
            delay: 0,                // NO STOP between transitions
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
        },

        allowTouchMove: true,     // optional: pure autoplay
    });



});
