document.addEventListener("DOMContentLoaded", () => {
    
    /* --- 1. EFEK TEKS MENGETIK LOOP --- */
    const words = ["Cesarrea.", "a Devloper.", "a Fullstack.", "Nice To Meet."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.querySelector(".typing-text");

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        if (typingElement) {
            typingElement.textContent = currentWord.substring(0, charIndex);
        }

        let typeSpeed = isDeleting ? 40 : 120;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 1800; // Diam sebentar setelah selesai mengetik satu kata
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400; // Jeda sebelum mulai kata baru
        }

        setTimeout(typeEffect, typeSpeed);
    }

    if (typingElement) typeEffect();


    /* --- 2. FITUR LOGIKA SAKELAR THEME (DARK / LIGHT MODE) --- */
    const themeToggleBtn = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector("i");

    // Ambil preferensi tema pengguna sebelumnya jika ada di penyimpanan browser
    const savedTheme = localStorage.getItem("theme") || "dark";
    htmlElement.setAttribute("data-theme", savedTheme);
    updateToggleIcon(savedTheme);

    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        
        htmlElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateToggleIcon(newTheme);
    });

    function updateToggleIcon(theme) {
        if (theme === "dark") {
            themeIcon.className = "fas fa-sun"; // Ikon matahari saat mode gelap aktif
            themeToggleBtn.style.color = "#ff6b35";
        } else {
            themeIcon.className = "fas fa-moon"; // Ikon bulan saat mode terang aktif
            themeToggleBtn.style.color = "#0284c7";
        }
    }


    /* --- 3. LOGIKA INDIKATOR NAV ITEM AKTIF SAAT DI-SCROLL --- */
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-menu .nav-item");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            if (item.getAttribute("href") === `#${currentSectionId}`) {
                item.classList.add("active");
            }
        });
    });
});

    /* --- 4. LOGIKA CLICK POP-UP GAMBAR (LIGHTBOX) --- */
    const lightbox = document.getElementById("portfolio-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const captionText = document.getElementById("lightbox-caption");
    const closeBtn = document.querySelector(".lightbox-close");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    portfolioItems.forEach(item => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            const title = item.querySelector(".portfolio-overlay h4");
            
            if (lightbox && lightboxImg) {
                lightbox.style.display = "block";
                lightboxImg.src = img.src;
                if (captionText && title) {
                    captionText.textContent = title.textContent;
                }
            }
        });
    });

    // Menutup modal saat tombol X diklik
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            lightbox.style.display = "none";
        });
    }

    // Menutup modal otomatis jika area luar gambar diklik
    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox || e.target === closeBtn) {
                lightbox.style.display = "none";
            }
        });
    }
