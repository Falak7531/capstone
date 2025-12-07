// Mobile menu toggle and dropdown functionality
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const mobileMenuBtn = document.createElement('button');
    const navbarCenter = document.querySelector('.navbar-center');
    const navbarLeft = document.querySelector('.navbar-left');

    // Create mobile menu button
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '☰';
    mobileMenuBtn.setAttribute('aria-label', 'Toggle menu');

    // Add mobile menu button on mobile view
    function updateMobileMenu() {
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.mobile-menu-btn') && navbarLeft) {
                navbarLeft.appendChild(mobileMenuBtn);
            }
        } else {
            if (document.querySelector('.mobile-menu-btn')) {
                mobileMenuBtn.remove();
            }
            // Reset menu state on desktop
            if (navbarCenter) {
                navbarCenter.classList.remove('mobile-visible');
            }
        }
    }

    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        navbarCenter.classList.toggle('mobile-visible');
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.navbar-center') && !e.target.closest('.mobile-menu-btn')) {
            navbarCenter.classList.remove('mobile-visible');
        }
    });

    // Handle dropdown on mobile
    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        const dropdown = item.querySelector('.dropdown-content');

        if (link && dropdown) {
            link.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    const isOpen = dropdown.style.display === 'block';
                    
                    // Close all other dropdowns
                    document.querySelectorAll('.dropdown-content').forEach(d => {
                        if (d !== dropdown) d.style.display = 'none';
                    });
                    
                    // Toggle current dropdown
                    dropdown.style.display = isOpen ? 'none' : 'block';
                }
            });
        }
    });

    // Handle window resize
    window.addEventListener('resize', updateMobileMenu);
    
    // Initialize
    updateMobileMenu();
});