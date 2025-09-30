/**
 * Main JavaScript for Picnic Games Website
 * Handles common functionality across all pages
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }

    // Back to top button functionality
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        });

        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Initialize Bootstrap tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize Bootstrap popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Form validation
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault();
                // Here you would typically send the form data to a server
                const formData = new FormData(form);
                console.log('Form submitted:', Object.fromEntries(formData));
                
                // Show success message
                const alert = document.createElement('div');
                alert.className = 'alert alert-success mt-3';
                alert.role = 'alert';
                alert.innerHTML = 'Thank you for your message! We will get back to you soon.';
                
                // Insert after the form
                form.parentNode.insertBefore(alert, form.nextSibling);
                
                // Reset form
                form.reset();
                form.classList.remove('was-validated');
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    alert.remove();
                }, 5000);
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Initialize Google Maps if the map element exists
    const mapElement = document.getElementById('map');
    if (mapElement && typeof google === 'undefined') {
        // Load Google Maps API only if not already loaded
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&callback=initMap`;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
        
        // Add error handling for Google Maps API
        script.onerror = function() {
            console.error('Error loading Google Maps API');
            mapElement.innerHTML = '<div class="alert alert-warning">Unable to load the map. Please check your internet connection.</div>';
        };
    }

    // Game filtering functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filterValue = this.getAttribute('data-filter');
                const gameItems = document.querySelectorAll('.game-item');
                
                // Update active button
                document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter games
                gameItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                        // Trigger AOS animation for filtered items
                        if (typeof AOS !== 'undefined') {
                            AOS.refresh();
                        }
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Initialize game modals
    const gameModal = document.getElementById('gameDetailModal');
    if (gameModal) {
        gameModal.addEventListener('show.bs.modal', function(event) {
            const button = event.relatedTarget;
            const gameId = button.getAttribute('data-game-id');
            const game = getGameById(gameId);
            
            if (game) {
                const modalTitle = gameModal.querySelector('.modal-title');
                const modalBody = gameModal.querySelector('.modal-body');
                
                modalTitle.textContent = game.title;
                
                // Build modal content
                let content = `
                    <div class="row">
                        <div class="col-md-6 mb-4 mb-md-0">
                            <img src="${game.image}" alt="${game.title}" class="img-fluid rounded">
                        </div>
                        <div class="col-md-6">
                            <p class="text-muted">${game.description}</p>
                            <div class="mb-3">
                                <span class="badge ${game.category === 'outdoor' ? 'bg-outdoor' : 'bg-indoor'} me-2">
                                    ${game.category.charAt(0).toUpperCase() + game.category.slice(1)}
                                </span>
                                <span class="badge bg-${game.subcategory} me-2">
                                    ${game.subcategory.charAt(0).toUpperCase() + game.subcategory.slice(1)}
                                </span>
                                <span class="badge bg-secondary">
                                    <i class="far fa-clock me-1"></i> ${game.time}
                                </span>
                            </div>
                            <h5>Materials Needed:</h5>
                            <ul class="mb-4">
                                ${game.materials.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                            <h5>How to Play:</h5>
                            <ol>
                                ${game.instructions.map(step => `<li>${step}</li>`).join('')}
                            </ol>
                        </div>
                    </div>
                `;
                
                modalBody.innerHTML = content;
            }
        });
    }
});

// Google Maps initialization
function initMap() {
    // Default coordinates (New York)
    const defaultLocation = { lat: 40.7128, lng: -74.0060 };
    
    // Create a map centered at default location
    const map = new google.maps.Map(document.getElementById('map'), {
        zoom: 12,
        center: defaultLocation,
        styles: [
            // ... (previous map styles remain the same)
        ]
    });

    // Try to get user's current location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };

                // Center map on user's location
                map.setCenter(userLocation);
                
                // Add a marker at user's location
                new google.maps.Marker({
                    position: userLocation,
                    map: map,
                    title: 'Your Location',
                    icon: {
                        url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png'
                    }
                });

                // Add a marker for Picnic Games HQ (example)
                const picnicHQ = { lat: 40.7128, lng: -74.0060 }; // Example coordinates
                new google.maps.Marker({
                    position: picnicHQ,
                    map: map,
                    title: 'Picnic Games HQ',
                    icon: {
                        url: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png'
                    }
                });

                // Add directions service
                const directionsService = new google.maps.DirectionsService();
                const directionsRenderer = new google.maps.DirectionsRenderer({
                    map: map,
                    suppressMarkers: true,
                    polylineOptions: {
                        strokeColor: '#0d6efd',
                        strokeOpacity: 0.8,
                        strokeWeight: 4
                    }
                });

                // Calculate and display route
                directionsService.route(
                    {
                        origin: userLocation,
                        destination: picnicHQ,
                        travelMode: google.maps.TravelMode.DRIVING
                    },
                    (response, status) => {
                        if (status === 'OK') {
                            directionsRenderer.setDirections(response);
                        }
                    }
                );
            },
            () => {
                // Handle location error
                console.error('Error: The Geolocation service failed.');
                
                // Add a marker for Picnic Games HQ (example)
                new google.maps.Marker({
                    position: defaultLocation,
                    map: map,
                    title: 'Picnic Games HQ'
                });
                
                // Show error message to user
                const mapContainer = document.getElementById('map');
                const errorMessage = document.createElement('div');
                errorMessage.className = 'alert alert-warning';
                errorMessage.role = 'alert';
                errorMessage.textContent = 'Unable to get your location. Showing default location instead.';
                mapContainer.parentNode.insertBefore(errorMessage, mapContainer);
            },
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            }
        );
    } else {
        // Browser doesn't support Geolocation
        console.error('Error: Your browser doesn\'t support geolocation.');
        
        // Add a marker for Picnic Games HQ (example)
        new google.maps.Marker({
            position: defaultLocation,
            map: map,
            title: 'Picnic Games HQ'
        });
    }
}

// Helper function to get game by ID (for modals)
function getGameById(gameId) {
    // This would typically come from your games data
    // For now, we'll return null and handle it in the UI
    console.log('Getting game with ID:', gameId);
    return null;
}

// Make functions available globally
window.initMap = initMap;
window.getGameById = getGameById;

// Featured Games Data
const featuredGames = [
    {
        id: 1,
        title: 'Treasure Hunt',
        description: 'An exciting outdoor adventure game where teams follow clues to find hidden treasures.',
        image: 'images/games/treasure-hunt.jpg',
        category: 'outdoor',
        subcategory: 'family',
        materials: ['Clues', 'Prizes', 'Paper', 'Pens'],
        time: '30-60 mins',
        instructions: [
            'Prepare clues and hide them in different locations',
            'Divide players into teams',
            'Give the first clue to each team',
            'Teams follow clues to find the next one',
            'First team to find the treasure wins!'
        ]
    },
    {
        id: 2,
        title: 'Charades',
        description: 'A classic party game where players act out words or phrases without speaking.',
        image: 'images/games/charades.jpg',
        category: 'indoor',
        subcategory: 'family',
        materials: ['Word cards', 'Timer', 'Paper', 'Pens'],
        time: '20-30 mins',
        instructions: [
            'Divide into two teams',
            'One player draws a word card',
            'Act out the word without speaking',
            'Team guesses within time limit',
            'Take turns between teams'
        ]
    },
    {
        id: 3,
        title: 'Sack Race',
        description: 'A fun outdoor race where participants hop forward while their legs are in a sack.',
        image: 'images/games/sack-race.jpg',
        category: 'outdoor',
        subcategory: 'kids',
        materials: ['Sacks or pillowcases', 'Cones or markers'],
        time: '15-30 mins',
        instructions: [
            'Mark start and finish lines',
            'Participants step into sacks',
            'On "Go", hop to the finish line',
            'First one to cross wins!',
            'Best of three rounds'
        ]
    }
];

// Initialize Featured Games Carousel
function initializeFeaturedGames() {
    const carouselInner = document.querySelector('#gamesCarousel .carousel-inner');
    
    if (!carouselInner) return;
    
    // Clear any existing content
    carouselInner.innerHTML = '';
    
    // Add carousel items
    featuredGames.forEach((game, index) => {
        const isActive = index === 0 ? 'active' : '';
        
        const carouselItem = document.createElement('div');
        carouselItem.className = `carousel-item ${isActive}`;
        carouselItem.style.backgroundImage = `url('${game.image}')`;
        carouselItem.style.backgroundSize = 'cover';
        carouselItem.style.backgroundPosition = 'center';
        carouselItem.style.height = '400px';
        carouselItem.style.borderRadius = '10px';
        
        carouselItem.innerHTML = `
            <div class="carousel-caption">
                <h3>${game.title}</h3>
                <p>${game.description}</p>
                <a href="game-detail.html?game_id=${game.id}" class="btn btn-primary">View Details</a>
            </div>
        `;
        
        carouselInner.appendChild(carouselItem);
    });
}

// Store games in localStorage if not already present
if (typeof(Storage) !== 'undefined') {
    if (!localStorage.getItem('picnicGames')) {
        localStorage.setItem('picnicGames', JSON.stringify(featuredGames));
    }
}

// Form validation for contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Reset error messages
        document.querySelectorAll('.invalid-feedback').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        
        // Validate name
        if (name === '') {
            showError('name', 'Please enter your name');
            isValid = false;
        }
        
        // Validate email
        if (email === '') {
            showError('email', 'Please enter your email');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate message
        if (message === '') {
            showError('message', 'Please enter your message');
            isValid = false;
        }
        
        if (isValid) {
            // Here you would typically send the form data to a server
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        }
    });
}

// Helper function to show error messages
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.classList.add('is-invalid');
    
    let errorElement = field.nextElementSibling;
    if (!errorElement || !errorElement.classList.contains('invalid-feedback')) {
        errorElement = document.createElement('div');
        errorElement.className = 'invalid-feedback';
        field.parentNode.insertBefore(errorElement, field.nextSibling);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// Helper function to validate email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Initialize Google Maps if on contact page
function initMap() {
    const mapElement = document.getElementById('map');
    if (!mapElement) return;
    
    // Default coordinates (can be changed to your location)
    const location = { lat: 40.7128, lng: -74.0060 }; // New York City
    
    const map = new google.maps.Map(mapElement, {
        zoom: 14,
        center: location,
        styles: [
            {
                featureType: 'all',
                elementType: 'labels.text.fill',
                stylers: [
                    { color: '#7c93a3' },
                    { lightness: '-10' }
                ]
            },
            {
                featureType: 'administrative.country',
                elementType: 'geometry',
                stylers: [
                    { visibility: 'on' }
                ]
            },
            {
                featureType: 'administrative.country',
                elementType: 'geometry.stroke',
                stylers: [
                    { color: '#a0a0a0' },
                    { weight: '0.5' }
                ]
            }
        ]
    });
    
    // Add a marker at the location
    new google.maps.Marker({
        position: location,
        map: map,
        title: 'Our Location'
    });
    
    // Try to get user's location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                // Add a marker for user's location
                new google.maps.Marker({
                    position: userLocation,
                    map: map,
                    title: 'Your Location',
                    icon: {
                        path: google.maps.SymbolPath.CIRCLE,
                        scale: 8,
                        fillColor: '#4285F4',
                        fillOpacity: 1,
                        strokeWeight: 2,
                        strokeColor: '#FFFFFF'
                    }
                });
                
                // Center the map to show both locations
                const bounds = new google.maps.LatLngBounds();
                bounds.extend(location);
                bounds.extend(userLocation);
                map.fitBounds(bounds);
                
                // Add some padding if needed
                map.panToBounds(bounds);
            },
            function() {
                // Handle location error
                console.log('Error: The Geolocation service failed.');
            }
        );
    }
}
