// Function untuk scroll otomatis ke bagian Contact
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });
}

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Ubah ikon tombol
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️'; 
    } else {
        themeToggle.textContent = '🌙'; 
    }
});

// Menambahkan event listener untuk interaksi tambahan jika diperlukan
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Smooth scrolling untuk semua link navigasi
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });
});