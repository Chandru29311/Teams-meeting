// =========================================================================
// Teams Template - Global JavaScript
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // 1. GLOBAL DARK / LIGHT MODE MANAGEMENT
    // =========================================================================
    const themeToggleBtns = document.querySelectorAll('.theme-toggle, #theme-toggle-btn, #theme-toggle');
    const htmlElement = document.documentElement;

    const updateTheme = () => {
        const isDark = htmlElement.classList.contains('dark');
        localStorage.theme = isDark ? 'dark' : 'light';
        // Dispatch custom event for pages to react (e.g., charts)
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: { isDark } }));
    };

    // Attach click events to all theme toggle buttons
    themeToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            updateTheme();
        });
    });


    // =========================================================================
    // 2. DESKTOP NAVBAR DROPDOWN LOGIC
    // =========================================================================
    const homeMenuBtn = document.getElementById('home-menu-btn');
    const homeDropdown = document.getElementById('home-dropdown');
    const homeArrow = document.getElementById('home-arrow');

    if (homeMenuBtn && homeDropdown) {
        // Toggle dropdown on click
        homeMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent document click from firing immediately
            homeDropdown.classList.toggle('hidden');

            // Rotate the arrow icon if it exists
            if (homeArrow) {
                if (homeDropdown.classList.contains('hidden')) {
                    homeArrow.style.transform = "rotate(0deg)";
                } else {
                    homeArrow.style.transform = "rotate(180deg)";
                }
            }
        });

        // Close dropdown when clicking anywhere else on the page
        document.addEventListener('click', (e) => {
            if (!homeMenuBtn.contains(e.target) && !homeDropdown.contains(e.target)) {
                homeDropdown.classList.add('hidden');
                if (homeArrow) {
                    homeArrow.style.transform = "rotate(0deg)";
                }
            }
        });
    }


    // =========================================================================
    // 3. MOBILE HAMBURGER MENU LOGIC
    // =========================================================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }


    // =========================================================================
    // 4. TEAMS-LIKE DASHBOARD CHAT SIMULATION
    // =========================================================================
    const chatForm = document.getElementById('chat-form');
    const messageInput = document.getElementById('message-input');
    const chatContainer = document.getElementById('chat-container');

    if (chatForm && messageInput && chatContainer) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page reload

            const messageText = messageInput.value.trim();
            if (messageText === '') return;

            // Get current time formatted as HH:MM AM/PM
            const now = new Date();
            const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            // Create new message HTML block
            const messageHTML = `
                <div class="flex gap-4 group animate-fade-in">
                    <div class="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold flex-shrink-0 shadow-sm mt-1">You</div>
                    <div class="flex-1">
                        <div class="flex items-baseline gap-2">
                            <span class="font-bold text-gray-900 dark:text-white">You</span>
                            <span class="text-xs text-gray-500">${timeString}</span>
                        </div>
                        <p class="text-gray-700 dark:text-gray-300 mt-1 leading-relaxed">${messageText}</p>
                    </div>
                </div>
            `;

            // Insert new message into the chat container
            chatContainer.insertAdjacentHTML('beforeend', messageHTML);

            // Clear input field
            messageInput.value = '';

            // Smooth scroll to the bottom of the chat
            chatContainer.scrollTo({
                top: chatContainer.scrollHeight,
                behavior: 'smooth'
            });
        });
    }

    // =========================================================================
    // 5. SCROLL REVEAL ANIMATIONS (Intersection Observer)
    // =========================================================================
    const revealElements = document.querySelectorAll('.reveal-up, .zoom-in');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Slightly offset the trigger point
    });

    revealElements.forEach(el => revealObserver.observe(el));

});
