document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // Mobile Menu Toggle
    // ==========================================
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            // Animate hamburger icon
            const spans = menuBtn.querySelectorAll('span');
            if (mobileMenu.classList.contains('active')) {
                spans[0].style.transform = 'translateY(8px) rotate(45deg)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // ==========================================
    // Navbar Scroll Effect
    // ==========================================
    const navbar = document.getElementById('navbar');
    
    // Only apply the effect on pages where hero is present (index)
    // On other pages, navbar is always styled based on CSS rules
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Initial check
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }
    }

    // ==========================================
    // Scroll Reveal Animation (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================
    // Testimonial Slider
    // ==========================================
    const testimonials = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.querySelector('.slide-btn.prev');
    const nextBtn = document.querySelector('.slide-btn.next');
    
    if (testimonials.length > 0 && prevBtn && nextBtn) {
        let currentSlide = 0;
        
        function showSlide(index) {
            testimonials.forEach((card, i) => {
                card.style.display = i === index ? 'block' : 'none';
            });
        }
        
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % testimonials.length;
            showSlide(currentSlide);
        });
        
        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
            showSlide(currentSlide);
        });
    }

    // ==========================================
    // Hero Canvas Animation (Smooth Crossfade Sequence)
    // ==========================================
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const frameCount = 71;
        const frames = [];
        let loadedFrames = 0;
        
        // Settings for smooth playback
        const totalDurationMs = 15000; // 15 seconds for a very slow, calm, and premium feel
        let startTime = null;
        
        // Setup canvas size
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const getImagePath = (index) => {
            const paddedIndex = index.toString().padStart(3, '0');
            return `assets/ezgif-frame-${paddedIndex}.png?v=3`;
        };

        // Preload frames
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = getImagePath(i);
            img.onload = () => {
                loadedFrames++;
                
                // Draw first frame as soon as it loads to prevent empty canvas
                if (i === 1) {
                    drawFrameCover(img, 1);
                }
                
                // Start animation once all frames are loaded
                if (loadedFrames === frameCount) {
                    requestAnimationFrame(animateSequence);
                }
            };
            
            frames.push(img);
        }

        // Helper to draw an image covering the canvas
        function drawFrameCover(img, alpha) {
            if (!img || !img.complete) return;
            
            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;
            
            let drawWidth = canvas.width;
            let drawHeight = canvas.height;
            let offsetX = 0;
            let offsetY = 0;
            
            if (canvasRatio > imgRatio) {
                drawHeight = canvas.width / imgRatio;
                offsetY = (canvas.height - drawHeight) / 2;
            } else {
                drawWidth = canvas.height * imgRatio;
                offsetX = (canvas.width - drawWidth) / 2;
            }
            
            ctx.globalAlpha = alpha;
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }

        // Main animation loop
        function animateSequence(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = (timestamp - startTime) % totalDurationMs;
            
            // Calculate progress (0.0 to 1.0) cycle
            const progress = elapsed / totalDurationMs;
            
            // Determine exact floating-point frame number
            const exactFrame = progress * frameCount;
            
            // Determine the two integer frames we are between
            const frame1Index = Math.floor(exactFrame) % frameCount;
            const frame2Index = (frame1Index + 1) % frameCount;
            
            // Determine the blend factor between the two frames (0.0 to 1.0)
            const blend = exactFrame - Math.floor(exactFrame);
            
            // 1) Clear canvas
            ctx.fillStyle = "#000";
            ctx.globalAlpha = 1;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // 2) Draw base frame at full opacity
            if (frames[frame1Index] && frames[frame1Index].complete) {
                drawFrameCover(frames[frame1Index], 1);
            }
            
            // 3) Draw next frame over it with variable opacity
            if (frames[frame2Index] && frames[frame2Index].complete && blend > 0) {
                drawFrameCover(frames[frame2Index], blend);
            }
            
            // Loop smoothly at 60fps monitor refresh rate
            requestAnimationFrame(animateSequence);
        }
    }
});
