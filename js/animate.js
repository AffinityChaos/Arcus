document.addEventListener("DOMContentLoaded", (e) => {
    gsap.registerPlugin(SplitText, ScrollTrigger, ScrollSmoother);
    const mainContent = document.querySelector('main');
    const footerText = document.querySelector('[data-gsap-text="footer-text"]');
    let split = SplitText.create(footerText, {
        type: "chars",
    });
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: mainContent,
            start: "bottom 46%",
            once: true,
            toggleActions: "play none none reverse",

        }
    });

    tl.from(split.chars, {
        y: 100,
        opacity: 0,
        stagger: 0.03,
        duration: 1,
        ease: "power2.out"
    })
    tl.call(() => split.revert());

    function animateAboutSection() {
        const section = document.querySelector('[data-gsap-section="about-section"]');
        if (!section) return;
        const heading = section.querySelector('[data-gsap-header="heading"]');
        const fadeContentItems = section.querySelectorAll('[data-gsap-content="text-content"] [data-gsap-item="item"]');
        if (heading && typeof SplitText !== 'undefined') {
            const splitH2 = new SplitText(heading, { type: "words,chars" });
            gsap.from(splitH2.chars, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                stagger: 0.03,
                ease: "back",
                scrollTrigger: {
                    trigger: heading,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            });
        } else {
            gsap.from(heading, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: "back",
                scrollTrigger: {
                    trigger: heading,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            });
        }
        gsap.from(fadeContentItems, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.15,
            scrollTrigger: {
                trigger: section,
                start: "top 75%",
                toggleActions: "play none none reverse",
            },
        });
    }
    function initCategoryAnimations() {
        const sectionElement = document.querySelector('[data-gsap-section="category"]');
        if (!sectionElement) {
            console.error("GSAP target section not found.");
            return;
        }
        const h2 = sectionElement.querySelector('[data-gsap-header="heading"]');
        if (h2 && typeof SplitText !== 'undefined') {
            const splitH2 = new SplitText(h2, { type: "words,chars" });

            gsap.from(splitH2.chars, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                stagger: 0.03,
                ease: "back",
                scrollTrigger: {
                    trigger: h2,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            });
        }
        const gridRows = sectionElement.querySelectorAll('.grid.mt-12');
        gridRows.forEach((row, index) => {
            const leftItem = row.querySelector('[data-gsap-item="left"]');
            const rightItem = row.querySelector('[data-gsap-item="right"]');

            if (!leftItem || !rightItem) return;
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: row,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                }
            });
            gsap.set([leftItem, rightItem], { opacity: 1 });

            tl.from(leftItem, {
                opacity: 0,
                x: -100,
                duration: 1.2,
                ease: "back"
            }, 0);
            tl.from(rightItem, {
                opacity: 0,
                x: 100,
                duration: 1.2,
                ease: "back"
            }, 0);
        });
    }

    function initFurnitureAnimations() {
        const sectionElement = document.querySelector('[data-gsap-section="furniture"]');
        if (!sectionElement) {
            console.error("GSAP target section 'furniture' not found.");
            return;
        }
        const h2 = sectionElement.querySelector('[data-gsap-header="heading"]');
        if (h2 && typeof SplitText !== 'undefined') {
            const splitH2 = new SplitText(h2, { type: "words,chars" });

            gsap.from(splitH2.chars, {
                y: 50,
                opacity: 0,
                duration: 0.6,
                stagger: 0.03,
                ease: "back",
                scrollTrigger: {
                    trigger: h2,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            });
        }
        const furnitureItems = sectionElement.querySelectorAll('[data-gsap-item="furniture-item"]');

        gsap.from(furnitureItems, {
            y: 100,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.3,
            scrollTrigger: {
                trigger: sectionElement.querySelector('.grid'),
                start: "top 75%",
                toggleActions: "play none none reverse",
            }
        });
    }


    function initBlogsAnimations() {
        const sectionElement = document.querySelector('[data-gsap-section="blogs"]');
        if (!sectionElement) {
            console.error("GSAP target section 'blogs' not found.");
            return;
        }

        const h2 = sectionElement.querySelector('[data-gsap-header="heading"]');
        const viewAllButton = sectionElement.querySelector('[data-gsap-header="item"]');
        const blogCards = sectionElement.querySelectorAll('[data-gsap-item="blog-card"]');
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionElement,
                start: "top 80%",
                toggleActions: "play none none reverse",
            }
        });
        if (h2 && typeof SplitText !== 'undefined') {
            const splitH2 = new SplitText(h2, { type: "words,chars" });

            gsap.from(splitH2.chars, {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.03,
                ease: "back",
                scrollTrigger: {
                    trigger: h2,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                }
            });
        }
        tl.from(viewAllButton, {
            opacity: 0,
            x: 100,
            duration: 0.8,
            ease: "power2.out",
        }, "-=0.3");
        tl.from(blogCards, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            stagger: 0.2,
        }, "-=0.5");
    }
    function initAboutAnimations() {
        const sectionElement = document.querySelector('[data-gsap-section="about"]');
        if (!sectionElement) {
            console.error("GSAP target section 'about' not found.");
            return;
        }

        const imageWrapper = sectionElement.querySelector('[data-gsap-image="image"]');
        const textContentWrapper = sectionElement.querySelector('[data-gsap-content="text-content"]');
        const textItems = sectionElement.querySelectorAll('[data-gsap-content="text-content"] [data-gsap-item="item"]');
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionElement.querySelector('.maximum-width'),
                start: "top 75%",
                toggleActions: "play none none reverse",
            }
        });
        tl.from(imageWrapper, {
            opacity: 0,
            x: -100,
            duration: 1.2,
            ease: "power2.out",
        }, 0);
        gsap.set(textItems, { opacity: 0, y: 20 });
        tl.to(textItems, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
        }, 0.4);
    }
    function animateWhyChooseUsSection() {
        // 1. Select Main Elements
        const section = document.querySelector('[data-gsap-section="why"]');
        if (!section) return;

        const heading = section.querySelector('[data-gsap-item="heading"]');
        const subHeading = section.querySelector('[data-gsap-item="sub-heading"]');
        const contentItems = section.querySelectorAll('[data-gsap-content="item"]');
        const dotsContainer = section.querySelector('[data-gsap-dots="dots"]');
        const dots = dotsContainer ? dotsContainer.querySelectorAll('span') : [];

        // Initialize SplitText
        let headingSplit;
        let subHeadingSplit;

        if (heading) {
            headingSplit = new SplitText(heading, { type: "chars" });
        }
        if (subHeading) {
            subHeadingSplit = new SplitText(subHeading, { type: "lines" });
        }

        const elementsToHide = [
            ...(headingSplit ? headingSplit.chars : []),
            ...(subHeadingSplit ? subHeadingSplit.words : []),
            ...contentItems,
            ...dots
        ];
        gsap.set(dots, { scale: 0.5 });
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
            }
        });
        if (headingSplit) {
            tl.from(
                headingSplit.chars,
                {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.03,
                    ease: "back",
                },
                0
            );
        }
        if (subHeadingSplit) {
            tl.from(
                subHeadingSplit.lines,
                {
                    y: 10,
                    autoAlpha: 0,
                    duration: 0.6,
                    ease: "power2.out",
                    stagger: 0.015,
                },
                0.3 
            );
        }
        if (contentItems.length > 0) {
            tl.from(
                contentItems,
                {
                    y: 50,
                    autoAlpha: 0,
                    duration: 0.8,
                    ease: "power3.out",
                    stagger: 0.15,
                },
                0.6 
            );
        }
        if (dots.length > 0) {
            tl.to(
                dots,
                {
                    scale: 1,
                    autoAlpha: 1,
                    duration: 0.5,
                    ease: "back.out(2)",
                    stagger: 0.1,
                },
                1.2
            );
        }
    }
    function animateCtaSection() {
        const section = document.querySelector('[data-gsap-section="cta"]');
        if (!section) return;

        const smallText = section.querySelector('[data-gsap-item="content"]');
        const heading = section.querySelector('[data-gsap-item="heading"]');
        const button = section.querySelector('[data-gsap-item="item"] a');
        let smallTextSplit;
        let headingSplit;

        if (smallText) {
            smallTextSplit = new SplitText(smallText, { type: "chars" });
        }
        if (heading) {
            headingSplit = new SplitText(heading, { type: "chars" });
        }
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
            }
        });
        if (smallTextSplit) {
            tl.from(
                smallTextSplit.chars,
                {
                    y: 30,
                    opacity:0,
                    duration: 0.5,
                    ease: "power2.out",
                    stagger: 0.015,
                },
                0
            );
        }
        if (headingSplit) {
            tl.from(
                headingSplit.chars,
                {
                    y: 50,
                    opacity:0,
                    duration: 0.8,
                    ease: "power3.out",
                    stagger: 0.03,
                },
                0.08
            );
        }
        if (button) {
            tl.from(
                button,
                {
                    y: 50,
                    autoAlpha: 0,
                    duration: 0.6,
                    ease: "power2.out",
                },
                0.7 
            );
        }
    }

    animateAboutSection();
    initCategoryAnimations();
    initFurnitureAnimations()
    initBlogsAnimations()
    initAboutAnimations()
    animateWhyChooseUsSection()
    animateCtaSection()

});
