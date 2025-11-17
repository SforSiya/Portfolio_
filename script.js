// Project Data
const projects = {
    flora: {
        title: 'Flora Boutique App',
        description: 'A beautiful e-commerce app for ordering custom floral arrangements and wedding bouquets. Built with an elegant, romantic design featuring soft pink tones and intuitive navigation. Browse curated collections of bouquets, bracelets, and gifts with detailed product views and pricing. Features include wishlist management, smart search with voice input, special offers and discounts, shopping cart with quantity adjustments, promo code support, and streamlined checkout with billing and payment options. Perfect for individuals planning weddings, special events, or looking to send meaningful floral gifts with a seamless shopping experience.',
        images: [
            'placeholder_flora11.jpg',
            'placeholder_flora12.jpg',
            'placeholder_flora13.jpg',
            'placeholder_flora14.jpg'
        ]
    },
    dailyoo: {
        title: 'Dailyoo Wellness App',
        description: ' A comprehensive wellness app designed to help you build healthy habits and track your daily wellness journey. Features a clean, colorful interface with dedicated sections for self-care, hydration, health, and fitness tracking. Monitor daily rituals and routines with customizable habit trackers, track hydration goals with visual progress indicators and reminders, practice mindful eating with meal planning and calorie tracking, log workouts and fitness activities with progress monitoring, view detailed history and statistics with weekly breakdowns, earn achievements and maintain streaks for consistency, and receive personalized insights and motivational tips. Perfect for individuals looking to improve their overall wellness, build sustainable habits, and stay accountable to their health goals with an intuitive and encouraging interface.',
        images: [
            'placeholder_dailyoo11.jpg',
            'placeholder_dailyoo12.jpg',
            'placeholder_dailyoo13.jpg',
            'placeholder_dailyoo14.jpg'
        ]
    },
    taskflow: {
        title: 'TaskFlow Productivity Tracker',
        description: 'A clean, efficient task management app built with modern design principles. The interface prioritizes clarity and usability through minimalist layouts and intuitive navigation. Features include smart task organization with categories and priority levels, calendar integration, progress tracking with detailed analytics, goal achievement system with streak tracking, and customizable notifications. Perfect for individuals seeking a distraction-free productivity tool to manage daily tasks, track goals, and build consistent habits.',
        images: [
            'placeholder_taskflow111.jpg',
            'placeholder_taskflow222.jpg',
            'placeholder_taskflow333.jpg',
            'placeholder_taskflow444.jpg'
        ]
    }
};

// Project Card Click Handler
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        const projectKey = this.dataset.project;
        const project = projects[projectKey];
        
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalDescription').textContent = project.description;
        
        const imagesContainer = document.getElementById('modalImages');
        
        if (project.images && project.images.length > 0) {
            imagesContainer.innerHTML = project.images.map(imgSrc => 
                `<img src="${imgSrc}" alt="${project.title}" style="width: 100%; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.3); margin-bottom: 2rem;" onerror="this.src='https://via.placeholder.com/1200x800/1a1a1a/888888?text=Image+Not+Found'; this.style.opacity='0.5';">`
            ).join('');
        } else {
            imagesContainer.innerHTML = '<p style="color: #888;">Project screens will be displayed here. Upload your project images to see them in the gallery.</p>';
        }
        
        document.getElementById('projectModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close Modal Function
function closeModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close Modal on Background Click
document.getElementById('projectModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});