/*
========================================
CODESANDBOX OPTIMIZED JAVASCRIPT
Car Rental Website - RentCarIndia
========================================

This JavaScript file is optimized for CodeSandbox deployment with:
- Pure vanilla JavaScript (no external dependencies)
- Embedded car data for immediate functionality
- Complete search and filter functionality
- Modal interactions
- Form handling
- Responsive animations
- Clean, well-documented code
*/

/* 
========================================
CAR DATA - EMBEDDED FOR CODESANDBOX
========================================
All car information with accurate Indian pricing
*/
const cars = [
    {
        id: 1,
        name: "Maruti Swift Dzire",
        category: "economy",
        price: 1800,
        seats: 4,
        transmission: "Manual",
        fuel: "Petrol",
        features: ["AC", "Music System", "GPS"],
        popular: true,
        description: "Perfect for city drives and short trips. Fuel-efficient and reliable."
    },
    {
        id: 2,
        name: "Hyundai Grand i10",
        category: "economy", 
        price: 1500,
        seats: 4,
        transmission: "Manual",
        fuel: "Petrol",
        features: ["AC", "Power Windows", "ABS"],
        description: "Compact car ideal for urban commuting with modern features."
    },
    {
        id: 3,
        name: "Tata Tiago",
        category: "economy",
        price: 1400,
        seats: 4,
        transmission: "Manual", 
        fuel: "Petrol",
        features: ["AC", "Music System", "Safety Features"],
        description: "Stylish and safe compact car with excellent build quality."
    },
    {
        id: 4,
        name: "Maruti Alto",
        category: "economy",
        price: 1200,
        seats: 4,
        transmission: "Manual",
        fuel: "Petrol", 
        features: ["AC", "Basic Features"],
        description: "Budget-friendly option for basic transportation needs."
    },
    {
        id: 5,
        name: "Hyundai Creta",
        category: "suv",
        price: 3400,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        features: ["AC", "Sunroof", "Touchscreen", "Safety Features"],
        popular: true,
        description: "Premium SUV with advanced features and commanding road presence."
    },
    {
        id: 6,
        name: "Toyota Innova Crysta", 
        category: "suv",
        price: 3900,
        seats: 7,
        transmission: "Manual",
        fuel: "Diesel",
        features: ["AC", "Premium Interior", "Safety Features", "Spacious"],
        popular: true,
        description: "Spacious MPV perfect for family trips and group travel."
    },
    {
        id: 7,
        name: "Tata Nexon",
        category: "suv",
        price: 2900,
        seats: 5,
        transmission: "Manual",
        fuel: "Petrol",
        features: ["AC", "Sunroof", "Safety Features", "Modern Design"],
        description: "Compact SUV with 5-star safety rating and modern styling."
    },
    {
        id: 8,
        name: "Mahindra XUV700",
        category: "suv", 
        price: 5500,
        seats: 7,
        transmission: "Automatic",
        fuel: "Petrol",
        features: ["AC", "Premium Features", "ADAS", "Sunroof"],
        description: "Feature-packed SUV with advanced driver assistance systems."
    },
    {
        id: 9,
        name: "BMW X1",
        category: "luxury",
        price: 9500,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        features: ["Premium AC", "Luxury Interior", "Advanced Safety", "Performance"],
        description: "Luxury compact SUV with premium features and performance."
    },
    {
        id: 10,
        name: "Audi A4",
        category: "luxury",
        price: 12000,
        seats: 5,
        transmission: "Automatic", 
        fuel: "Petrol",
        features: ["Luxury Features", "Premium Sound", "Advanced Tech", "Comfort"],
        description: "Executive sedan with cutting-edge technology and luxury."
    },
    {
        id: 11,
        name: "Mercedes E-Class",
        category: "luxury",
        price: 18000,
        seats: 5,
        transmission: "Automatic",
        fuel: "Petrol",
        features: ["Ultra Luxury", "Premium Comfort", "Advanced Features", "Prestige"],
        description: "Premium executive sedan with unmatched comfort and prestige."
    },
    {
        id: 12,
        name: "Toyota Vellfire",
        category: "luxury",
        price: 50000,
        seats: 7,
        transmission: "Automatic",
        fuel: "Hybrid",
        features: ["Ultra Luxury", "Executive Lounge", "Premium Comfort", "VIP Experience"],
        description: "Ultra-luxury MPV with executive lounge seating and hybrid technology."
    }
];

/* 
========================================
GLOBAL VARIABLES & DOM ELEMENTS
========================================
*/
let currentFilter = 'all';
let filteredCars = [...cars];

// DOM element references
const carsGrid = document.getElementById('cars-grid');
const filterTabs = document.querySelectorAll('.filter-tab');
const categoryCards = document.querySelectorAll('.category-card');
const modal = document.getElementById('car-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');
const searchButton = document.getElementById('search-cars');
const contactForm = document.getElementById('contact-form');

/* 
========================================
INITIALIZATION
========================================
Initialize the application when DOM is ready
*/
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚗 RentCarIndia App Initialized');
    initializeApp();
});

function initializeApp() {
    renderCars(cars);
    setupEventListeners();
    setTodayDate();
    addScrollAnimations();
    console.log(`✅ App ready with ${cars.length} cars loaded`);
}

/* 
========================================
DATE HANDLING
========================================
Set up date inputs with proper validation
*/
function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    const pickupDate = document.getElementById('pickup-date');
    const returnDate = document.getElementById('return-date');
    
    if (pickupDate) {
        pickupDate.min = today;
        pickupDate.value = today;
    }
    
    if (returnDate) {
        returnDate.min = today;
        // Set return date to tomorrow by default
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        returnDate.value = tomorrow.toISOString().split('T')[0];
    }
}

/* 
========================================
EVENT LISTENERS SETUP
========================================
Set up all interactive elements
*/
function setupEventListeners() {
    // Filter tabs for car categories
    filterTabs.forEach(tab => {
        tab.addEventListener('click', handleFilterClick);
    });

    // Category cards in the categories section
    categoryCards.forEach(card => {
        const button = card.querySelector('button[data-filter]');
        if (button) {
            button.addEventListener('click', handleCategoryClick);
        }
    });

    // Search functionality
    if (searchButton) {
        searchButton.addEventListener('click', handleSearch);
    }

    // Modal controls
    if (closeModal) {
        closeModal.addEventListener('click', hideModal);
    }

    if (modal) {
        modal.addEventListener('click', handleModalClick);
    }

    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Smooth scrolling for navigation
    setupSmoothScrolling();

    // Date validation
    setupDateValidation();

    console.log('✅ Event listeners set up successfully');
}

/* 
========================================
FILTER & SEARCH FUNCTIONALITY
========================================
*/
function handleFilterClick(e) {
    e.preventDefault();
    const filter = e.target.getAttribute('data-filter');
    console.log('🔍 Filter clicked:', filter);
    
    setActiveFilter(filter);
    filterCars(filter);
}

function handleCategoryClick(e) {
    e.preventDefault();
    const filter = e.target.getAttribute('data-filter');
    console.log('🏷️ Category filter clicked:', filter);
    
    setActiveFilter(filter);
    filterCars(filter);
    
    // Smooth scroll to fleet section
    scrollToSection('fleet');
}

function setActiveFilter(filter) {
    currentFilter = filter;
    
    filterTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-filter') === filter) {
            tab.classList.add('active');
        }
    });
}

function filterCars(category) {
    console.log('🚗 Filtering cars by category:', category);
    
    let newFilteredCars = [];
    
    if (category === 'all') {
        newFilteredCars = [...cars];
    } else {
        newFilteredCars = cars.filter(car => car.category === category);
    }
    
    filteredCars = newFilteredCars;
    console.log(`📊 Filtered results: ${filteredCars.length} cars`);
    
    renderCars(filteredCars);
}

function handleSearch(e) {
    e.preventDefault();
    
    const pickupLocation = document.getElementById('pickup-location').value;
    const dropoffLocation = document.getElementById('dropoff-location').value;
    const pickupDate = document.getElementById('pickup-date').value;
    const returnDate = document.getElementById('return-date').value;
    const carType = document.getElementById('car-type').value;

    // Validation
    if (!pickupLocation) {
        showNotification('Please select a pickup location', 'warning');
        return;
    }
    
    if (!pickupDate || !returnDate) {
        showNotification('Please select pickup and return dates', 'warning');
        return;
    }

    // Filter cars based on search criteria
    let searchResults = [...cars];
    
    if (carType && carType !== '') {
        searchResults = searchResults.filter(car => car.category === carType);
    }

    // Update active filter and render results
    if (carType && carType !== '') {
        setActiveFilter(carType);
    } else {
        setActiveFilter('all');
    }
    
    filteredCars = searchResults;
    renderCars(filteredCars);
    
    // Scroll to results
    scrollToSection('fleet');
    
    // Show success notification
    showNotification(`Found ${searchResults.length} cars for your search criteria`, 'success');
    
    console.log('🔍 Search completed:', {
        pickup: pickupLocation,
        dropoff: dropoffLocation,
        dates: `${pickupDate} to ${returnDate}`,
        type: carType,
        results: searchResults.length
    });
}

/* 
========================================
CAR RENDERING
========================================
Display cars in the grid
*/
function renderCars(carsToRender) {
    if (!carsGrid) {
        console.error('❌ Cars grid element not found');
        return;
    }
    
    // Clear existing content
    carsGrid.innerHTML = '';
    
    if (carsToRender.length === 0) {
        carsGrid.innerHTML = `
            <div class="loading" style="grid-column: 1/-1;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.5;"></i>
                <p>No cars found matching your criteria.</p>
                <p style="font-size: 14px; color: var(--color-text-secondary);">Try adjusting your filters or search parameters.</p>
            </div>
        `;
        return;
    }

    // Render each car
    carsToRender.forEach((car, index) => {
        const carCard = createCarCard(car);
        carsGrid.appendChild(carCard);
        
        // Add staggered animation
        setTimeout(() => {
            carCard.style.opacity = '1';
            carCard.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    console.log(`✅ Rendered ${carsToRender.length} cars`);
}

function createCarCard(car) {
    const div = document.createElement('div');
    div.className = 'car-card';
    div.setAttribute('data-category', car.category);
    div.style.opacity = '0';
    div.style.transform = 'translateY(20px)';
    div.style.transition = 'all 0.5s ease';

    const fuelIcon = getFuelIcon(car.fuel);
    const transmissionIcon = getTransmissionIcon(car.transmission);
    
    div.innerHTML = `
        <div class="car-card__image">
            <i class="fas fa-car"></i>
            ${car.popular ? '<div class="car-card__badge">Popular</div>' : ''}
        </div>
        <div class="car-card__content">
            <div class="car-card__header">
                <div>
                    <h3 class="car-card__name">${car.name}</h3>
                </div>
                <div class="car-card__price">
                    ₹${car.price.toLocaleString('en-IN')}
                    <span>/day</span>
                </div>
            </div>
            <div class="car-card__specs">
                <div class="car-card__spec">
                    <i class="fas fa-users"></i>
                    <span>${car.seats} Seats</span>
                </div>
                <div class="car-card__spec">
                    <i class="fas ${transmissionIcon}"></i>
                    <span>${car.transmission}</span>
                </div>
                <div class="car-card__spec">
                    <i class="fas ${fuelIcon}"></i>
                    <span>${car.fuel}</span>
                </div>
                <div class="car-card__spec">
                    <i class="fas fa-shield-alt"></i>
                    <span>Insurance</span>
                </div>
            </div>
            <div class="car-card__features">
                ${car.features.map(feature => `<span class="car-card__feature">${feature}</span>`).join('')}
            </div>
            <div class="car-card__actions">
                <button class="btn btn--outline view-details-btn" data-car-id="${car.id}">
                    <i class="fas fa-info-circle"></i> Details
                </button>
                <button class="btn btn--primary book-now-btn" data-car-id="${car.id}">
                    <i class="fas fa-calendar-check"></i> Book Now
                </button>
            </div>
        </div>
    `;

    // Add event listeners to buttons
    const viewDetailsBtn = div.querySelector('.view-details-btn');
    const bookNowBtn = div.querySelector('.book-now-btn');

    viewDetailsBtn.addEventListener('click', () => showCarDetails(car.id));
    bookNowBtn.addEventListener('click', () => bookCar(car.id));

    return div;
}

/* 
========================================
UTILITY FUNCTIONS
========================================
Helper functions for icons and formatting
*/
function getFuelIcon(fuel) {
    const icons = {
        'petrol': 'fa-gas-pump',
        'diesel': 'fa-gas-pump',
        'hybrid': 'fa-leaf',
        'electric': 'fa-bolt'
    };
    return icons[fuel.toLowerCase()] || 'fa-gas-pump';
}

function getTransmissionIcon(transmission) {
    return transmission.toLowerCase() === 'automatic' ? 'fa-cog' : 'fa-cogs';
}

/* 
========================================
MODAL FUNCTIONALITY
========================================
Car details modal management
*/
function showCarDetails(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) {
        console.error('❌ Car not found:', carId);
        return;
    }

    console.log('🔍 Showing details for:', car.name);

    const fuelIcon = getFuelIcon(car.fuel);
    const transmissionIcon = getTransmissionIcon(car.transmission);

    modalBody.innerHTML = `
        <div class="modal-car__image">
            <i class="fas fa-car"></i>
        </div>
        <div class="modal-car__header">
            <div>
                <h2>${car.name}</h2>
                <p style="color: var(--color-text-secondary); margin-top: 8px; font-size: 16px;">
                    ${car.category.charAt(0).toUpperCase() + car.category.slice(1)} Category • ${car.description}
                </p>
            </div>
            <div class="modal-car__price">
                ₹${car.price.toLocaleString('en-IN')}
                <span style="font-size: 14px; font-weight: normal; color: var(--color-text-secondary);">/day</span>
            </div>
        </div>
        
        <div class="modal-car__specs">
            <div class="modal-car__spec">
                <i class="fas fa-users"></i>
                <span>${car.seats} Seater</span>
            </div>
            <div class="modal-car__spec">
                <i class="fas ${transmissionIcon}"></i>
                <span>${car.transmission}</span>
            </div>
            <div class="modal-car__spec">
                <i class="fas ${fuelIcon}"></i>
                <span>${car.fuel}</span>
            </div>
            <div class="modal-car__spec">
                <i class="fas fa-shield-alt"></i>
                <span>Full Insurance</span>
            </div>
        </div>
        
        <div class="modal-car__features">
            <h4>Features & Amenities</h4>
            <div class="modal-car__feature-list">
                ${car.features.map(feature => `<span class="modal-car__feature">${feature}</span>`).join('')}
                <span class="modal-car__feature">24/7 Support</span>
                <span class="modal-car__feature">Free Cancellation</span>
                <span class="modal-car__feature">Unlimited KMs</span>
                <span class="modal-car__feature">Roadside Assistance</span>
            </div>
        </div>
        
        <div style="margin-top: 24px; display: flex; gap: 12px;">
            <button class="btn btn--outline" style="flex: 1;" onclick="hideModal()">
                <i class="fas fa-times"></i> Close
            </button>
            <button class="btn btn--primary" style="flex: 2;" onclick="bookCar(${car.id})">
                <i class="fas fa-calendar-check"></i> Book for ₹${car.price.toLocaleString('en-IN')}/day
            </button>
        </div>
    `;

    showModal();
}

function showModal() {
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal() {
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function handleModalClick(e) {
    if (e.target === modal || e.target.classList.contains('modal__overlay')) {
        hideModal();
    }
}

/* 
========================================
BOOKING FUNCTIONALITY
========================================
Handle car booking process
*/
function bookCar(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) {
        console.error('❌ Car not found for booking:', carId);
        return;
    }
    
    console.log('📅 Booking initiated for:', car.name);
    hideModal();
    
    // Show booking confirmation
    showNotification(`Booking initiated for ${car.name}!`, 'success');
    
    // Simulate booking process with detailed information
    setTimeout(() => {
        const bookingDetails = `
🚗 BOOKING CONFIRMATION

Car: ${car.name}
Category: ${car.category.toUpperCase()}
Price: ₹${car.price.toLocaleString('en-IN')}/day
Seats: ${car.seats} | ${car.transmission} | ${car.fuel}

Features: ${car.features.join(', ')}

✅ Booking Details:
• Free cancellation up to 1 hour before pickup
• Unlimited kilometers included
• 24/7 roadside assistance
• Full insurance coverage

📞 Our team will contact you shortly to complete the booking process.

For immediate assistance:
Call: +91 9876543210
Email: bookings@rentcarindia.com
        `;
        
        alert(bookingDetails);
    }, 1000);
}

/* 
========================================
CONTACT FORM HANDLING
========================================
Process contact form submissions
*/
function handleContactForm(e) {
    e.preventDefault();
    console.log('📧 Contact form submitted');
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Validation
    if (!name || !email || !message) {
        showNotification('Please fill in all fields', 'warning');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'warning');
        return;
    }
    
    // Simulate form submission
    showNotification('Thank you for your message! We will get back to you within 24 hours.', 'success');
    e.target.reset();
    
    console.log('✅ Contact form processed:', { name, email, messageLength: message.length });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* 
========================================
NOTIFICATION SYSTEM
========================================
Show user notifications
*/
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const colors = {
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        info: 'var(--color-primary)'
    };
    
    const icons = {
        success: 'fa-check-circle',
        warning: 'fa-exclamation-triangle',
        error: 'fa-times-circle',
        info: 'fa-info-circle'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1001;
        max-width: 350px;
        font-size: 14px;
        line-height: 1.4;
        display: flex;
        align-items: center;
        gap: 8px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    console.log(`📢 Notification: ${type.toUpperCase()} - ${message}`);
}

/* 
========================================
SMOOTH SCROLLING & NAVIGATION
========================================
Handle smooth scrolling between sections
*/
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        console.log('🔄 Scrolled to section:', sectionId);
    }
}

/* 
========================================
DATE VALIDATION
========================================
Handle date input validation
*/
function setupDateValidation() {
    const pickupDate = document.getElementById('pickup-date');
    const returnDate = document.getElementById('return-date');
    
    if (pickupDate && returnDate) {
        pickupDate.addEventListener('change', () => {
            const pickup = new Date(pickupDate.value);
            const minReturn = new Date(pickup);
            minReturn.setDate(minReturn.getDate() + 1);
            
            returnDate.min = minReturn.toISOString().split('T')[0];
            
            // If return date is before new minimum, update it
            if (new Date(returnDate.value) <= pickup) {
                returnDate.value = minReturn.toISOString().split('T')[0];
            }
        });
    }
}

/* 
========================================
SCROLL ANIMATIONS
========================================
Add animations on scroll
*/
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.category-card, .service-card, .feature-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

/* 
========================================
WINDOW LOAD EVENT
========================================
Final initialization when everything is loaded
*/
window.addEventListener('load', () => {
    // Re-render cars to ensure everything is displayed
    renderCars(cars);
    
    // Add CSS animations for notification system
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    console.log('🎉 RentCarIndia fully loaded and ready!');
});

/* 
========================================
ERROR HANDLING
========================================
Global error handler for better debugging
*/
window.addEventListener('error', (e) => {
    console.error('❌ JavaScript Error:', e.error);
});

/* 
========================================
CODESANDBOX DEPLOYMENT NOTES
========================================

To deploy this application in CodeSandbox:

1. Create a new Vanilla JavaScript sandbox
2. Replace the contents of:
   - index.html with the provided HTML
   - style.css with the provided CSS  
   - app.js with this JavaScript file

3. The application will work immediately without any build process
4. All dependencies are loaded via CDN (Font Awesome)
5. All car data is embedded in this JavaScript file
6. No external API calls or databases required

Features included:
✅ Responsive design for all screen sizes
✅ Car filtering by category
✅ Search functionality with validation
✅ Modal popups for car details
✅ Contact form with validation
✅ Smooth scrolling navigation
✅ Interactive animations
✅ Notification system
✅ Date validation for rental periods
✅ Indian pricing and car models
✅ Clean, modern UI with hover effects

The application is fully self-contained and optimized for CodeSandbox deployment.
*/
