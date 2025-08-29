// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initWelcomeMessage();
    initMobileMenu();
    initSmoothScrolling();
    initFormValidation();
    updateCurrentTime();
    
    // Update time every second
    setInterval(updateCurrentTime, 1000);
});

// Welcome Message Functionality
function initWelcomeMessage() {
    const welcomeMessage = document.getElementById('welcome-message');
    
    // Always prompt for user's name
    let userName = prompt('Masukkan nama Anda:') || 'User';
    
    // Update welcome message
    if (welcomeMessage) {
        welcomeMessage.textContent = `Hi ${userName}, Welcome To Website`;
    }
}

// Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form Validation and Submission
function initFormValidation() {
    const messageForm = document.getElementById('messageForm');
    const submittedData = document.getElementById('submittedData');
    
    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const nama = formData.get('nama');
            const tanggalLahir = formData.get('tanggalLahir');
            const jenisKelamin = formData.get('jenisKelamin');
            const pesan = formData.get('pesan');
            
            // Validate form data
            if (!nama || !tanggalLahir || !jenisKelamin || !pesan) {
                alert('Mohon lengkapi semua field!');
                return;
            }
            
            // Format date for display
            const formattedDate = formatDate(tanggalLahir);
            
            // Display submitted data
            if (submittedData) {
                submittedData.innerHTML = `
                    <div><strong>Nama:</strong> ${nama}</div>
                    <div><strong>Tanggal Lahir:</strong> ${formattedDate}</div>
                    <div><strong>Jenis Kelamin:</strong> ${jenisKelamin}</div>
                    <div><strong>Pesan:</strong> ${pesan}</div>
                `;
            }
            
            // Clear form
            this.reset();
            
            // Show success message
            alert('Pesan berhasil dikirim!');
        });
    }
}

// Format date from input to display format
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

// Update Current Time
function updateCurrentTime() {
    const currentTimeElement = document.getElementById('currentTime');
    
    if (currentTimeElement) {
        const now = new Date();
        const timeString = now.toString();
        currentTimeElement.textContent = `Current time: ${timeString}`;
    }
}

// Add active class to navigation based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to portfolio items
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add click effect to office circles
    const officeCircles = document.querySelectorAll('.office-circle');
    officeCircles.forEach(circle => {
        circle.addEventListener('click', function() {
            this.style.backgroundColor = '#007bff';
            this.style.color = 'white';
            
            setTimeout(() => {
                this.style.backgroundColor = '#f8f9fa';
                this.style.color = 'black';
            }, 500);
        });
    });
});

// Form field validation on input
document.addEventListener('DOMContentLoaded', function() {
    const namaInput = document.getElementById('nama');
    const pesanInput = document.getElementById('pesan');
    
    if (namaInput) {
        namaInput.addEventListener('input', function() {
            if (this.value.length < 2) {
                this.style.borderColor = '#dc3545';
            } else {
                this.style.borderColor = '#28a745';
            }
        });
    }
    
    if (pesanInput) {
        pesanInput.addEventListener('input', function() {
            if (this.value.length < 10) {
                this.style.borderColor = '#dc3545';
            } else {
                this.style.borderColor = '#28a745';
            }
        });
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
