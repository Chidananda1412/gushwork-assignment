document.addEventListener('DOMContentLoaded', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('header');

    /**
     * Mobile Menu Navigation
     * Toggles the active state of the mobile menu overlay and the hamburger icon.
     */
    mobileMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        // Animate hamburger icon lines into an 'X' shape using CSS transforms
        const spans = mobileMenu.querySelectorAll('span');
        if (mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    /**
     * Mobile Dropdown Handling
     * Prevents default link behavior on mobile to allow dropdowns to expand instead of navigating.
     */
    const dropdownItems = document.querySelectorAll('.has-dropdown');
    dropdownItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                item.classList.toggle('active');
            }
        });
    });

    /**
     * Click Outside to Close Menu
     * Ensures the mobile menu closes automatically if the user clicks outside the menu boundaries.
     */
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !mobileMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            mobileMenu.classList.remove('active');
            const spans = mobileMenu.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    /**
     * Sticky Header Scroll Logic
     * Activates the sticky glassmorphism header once the user scrolls past 80% of the initial viewport height (first fold).
     */
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        const firstFold = window.innerHeight * 0.8; // Trigger a bit before first fold ends

        if (currentScroll > firstFold) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        lastScroll = currentScroll;
    });

    /**
     * Interactive Image Zoom (Hero Gallery)
     * Tracks mouse movement over the main hero image to create a high-fidelity panning/zoom effect.
     * The transform origin is dynamically updated based on cursor coordinates.
     */
    const mainImgContainer = document.querySelector('.main-img');
    const mainImg = mainImgContainer.querySelector('img');

    mainImgContainer.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = mainImgContainer.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        
        mainImg.style.transformOrigin = `${x}% ${y}%`;
        mainImg.style.transform = 'scale(2)';
    });

    mainImgContainer.addEventListener('mouseleave', () => {
        mainImg.style.transform = 'scale(1)';
        mainImg.style.transformOrigin = 'center center';
    });
    /**
     * Hero Image Carousel Gallery
     * Manages state between the main display image and the thumbnail strip,
     * allowing synchronization via click events or Next/Prev arrow navigation.
     */
    const thumbBoxes = document.querySelectorAll('.thumb-box');
    const prevBtn = document.querySelector('.gallery-nav-btn.prev');
    const nextBtn = document.querySelector('.gallery-nav-btn.next');
    let currentIndex = 0;

    const updateGallery = (index) => {
        currentIndex = (index + thumbBoxes.length) % thumbBoxes.length;
        const targetBox = thumbBoxes[currentIndex];
        const newSrc = targetBox.querySelector('img').src;
        mainImg.src = newSrc;
        
        thumbBoxes.forEach(b => b.classList.remove('active'));
        targetBox.classList.add('active');
    };
    
    thumbBoxes.forEach((box, index) => {
        box.addEventListener('click', () => {
            updateGallery(index);
        });
    });

    prevBtn.addEventListener('click', () => {
        updateGallery(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        updateGallery(currentIndex + 1);
    });

    /**
     * FAQ Accordion Component
     * Enables toggle functionality for frequently asked questions.
     * Ensures only one accordion item is open at a time by automatically closing siblings.
     */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(other => other.classList.remove('active'));
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    /**
     * Manufacturing Process Timeline (Tabs)
     * Handles the switching of active states between sequential tabs in the manufacturing section,
     * hiding unrelated content and revealing the requested step.
     */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.process-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            
            // Update buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === target) {
                    content.classList.add('active');
                }
            });
        });
    });
});

