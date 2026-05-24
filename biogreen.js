// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
const inquiryForm = document.getElementById('inquiryForm');
const yearSpan = document.getElementById('year');

// ===== Set Current Year in Footer =====
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ===== Mobile Navigation Toggle =====
mobileToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// ===== Close mobile menu when clicking a link =====
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileToggle?.querySelector('i');
        icon?.classList.remove('fa-times');
        icon?.classList.add('fa-bars');
    });
});

// ===== Navbar scroll effect =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
    }
});

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Form Submission Handler =====
if (inquiryForm) {
    const openMailClient = (formData) => {
        const subject = `Website Inquiry: ${formData.interest || 'General'}`;
        const bodyLines = [
            `Name: ${formData.name}`,
            `Email: ${formData.email}`,
            `Phone: ${formData.phone || 'Not provided'}`,
            `Interest: ${formData.interest || 'Not specified'}`,
            '',
            `Message:`,
            `${formData.message}`,
        ];
        const body = bodyLines.join('\n');
        const recipient = 'okotsimonpeter05@gmail.com';
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    inquiryForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            interest: document.getElementById('interest').value,
            message: document.getElementById('message').value.trim(),
        };

        const submitBtn = inquiryForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            const response = await fetch('/send-message', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.error || 'Unable to send message');
            }

            alert('✅ Your message was sent successfully! We will get back to you soon.');
            inquiryForm.reset();
        } catch (error) {
            console.error('Form submission error:', error);

            if (window.location.protocol === 'file:' || error.message.includes('Failed to fetch') || error.message.includes('Unable to send message')) {
                alert('⚠️ The form server is not available or the message could not be sent. Opening your email client so you can still send the message.');
                openMailClient(formData);
            } else {
                alert('⚠️ Failed to send your message through the form. Please email okotsimonpeter05@gmail.com directly.');
            }
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ===== Performance: Lazy load images (placeholder for production) =====
// In production, add: <img data-src="image.jpg" class="lazy" alt="...">
// and use Intersection Observer to load when in viewport

// ===== Initialize on DOM load =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 EcoVault Solutions website loaded successfully');
    
    // Add active class to current section in nav (optional enhancement)
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});