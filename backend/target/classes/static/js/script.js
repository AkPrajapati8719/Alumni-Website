// Alumni Website - Main JavaScript File
// Handles navigation, dynamic content loading, and form interactions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNavigation();
    initPortalFormToggle();
    initPasswordToggle();
    initFileUpload();
    initFormHandlers();
    loadDynamicContent();
});

// ==============================================
// NAVIGATION FUNCTIONALITY
// ==============================================

function initMobileNavigation() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            const isHidden = mobileMenu.classList.contains('hidden');
            
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                mobileMenuButton.innerHTML = '<i class="fas fa-times text-xl"></i>';
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenuButton.innerHTML = '<i class="fas fa-bars text-xl"></i>';
            }
        });
    }
}

// ==============================================
// PORTAL FORM TOGGLE FUNCTIONALITY
// ==============================================

function initPortalFormToggle() {
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginSection = document.getElementById('login');
    const registerSection = document.getElementById('register');
    const switchToRegister = document.getElementById('switch-to-register');
    const switchToLogin = document.getElementById('switch-to-login');

    function showLogin() {
        if (loginSection && registerSection) {
            loginSection.classList.remove('hidden');
            registerSection.classList.add('hidden');
        }
        if (loginTab && registerTab) {
            loginTab.classList.add('bg-blue-600', 'text-white');
            loginTab.classList.remove('text-gray-600');
            registerTab.classList.remove('bg-blue-600', 'text-white');
            registerTab.classList.add('text-gray-600');
        }
    }

    function showRegister() {
        if (loginSection && registerSection) {
            loginSection.classList.add('hidden');
            registerSection.classList.remove('hidden');
        }
        if (loginTab && registerTab) {
            registerTab.classList.add('bg-blue-600', 'text-white');
            registerTab.classList.remove('text-gray-600');
            loginTab.classList.remove('bg-blue-600', 'text-white');
            loginTab.classList.add('text-gray-600');
        }
    }

    // Tab click handlers
    if (loginTab) loginTab.addEventListener('click', showLogin);
    if (registerTab) registerTab.addEventListener('click', showRegister);
    if (switchToRegister) switchToRegister.addEventListener('click', showRegister);
    if (switchToLogin) switchToLogin.addEventListener('click', showLogin);

    // Check URL hash for direct navigation
    const hash = window.location.hash;
    if (hash === '#register') {
        showRegister();
    } else if (hash === '#login') {
        showLogin();
    }
}

// ==============================================
// PASSWORD VISIBILITY TOGGLE
// ==============================================

function initPasswordToggle() {
    const passwordToggles = [
        'toggle-login-password',
        'toggle-reg-password',
        'toggle-confirm-password'
    ];

    passwordToggles.forEach(toggleId => {
        const toggle = document.getElementById(toggleId);
        if (toggle) {
            toggle.addEventListener('click', function() {
                const input = toggle.parentElement.querySelector('input');
                const icon = toggle.querySelector('i');
                
                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                }
            });
        }
    });
}

// ==============================================
// FILE UPLOAD FUNCTIONALITY
// ==============================================

function initFileUpload() {
    const fileInput = document.getElementById('resume-file');
    const dropArea = document.getElementById('file-drop-area');
    const fileName = document.getElementById('file-name');

    if (fileInput && dropArea) {
        // Click to upload
        dropArea.addEventListener('click', () => fileInput.click());

        // File input change
        fileInput.addEventListener('change', function(e) {
            handleFileSelect(e.target.files[0]);
        });

        // Drag and drop functionality
        dropArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            dropArea.classList.add('border-blue-500', 'bg-blue-50');
        });

        dropArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            dropArea.classList.remove('border-blue-500', 'bg-blue-50');
        });

        dropArea.addEventListener('drop', function(e) {
            e.preventDefault();
            dropArea.classList.remove('border-blue-500', 'bg-blue-50');
            handleFileSelect(e.dataTransfer.files[0]);
        });
    }

    function handleFileSelect(file) {
        if (file && fileName) {
            fileName.textContent = `Selected: ${file.name}`;
            fileName.classList.remove('hidden');
        }
    }
}

// ==============================================
// FORM HANDLERS
// ==============================================

function initFormHandlers() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Registration form
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistration);
    }

    // Event registration form
    const eventForm = document.getElementById('event-registration-form');
    if (eventForm) {
        eventForm.addEventListener('submit', handleEventRegistration);
    }

    // Story submission form
    const storyForm = document.getElementById('story-submission-form');
    if (storyForm) {
        storyForm.addEventListener('submit', handleStorySubmission);
    }

    // Resume upload form
    const resumeForm = document.getElementById('resume-upload-form');
    if (resumeForm) {
        resumeForm.addEventListener('submit', handleResumeUpload);
    }

    // Job filter
    const filterBtn = document.getElementById('filter-jobs-btn');
    if (filterBtn) {
        filterBtn.addEventListener('click', handleJobFilter);
    }
}

function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Show success message (in real app, this would authenticate)
    showNotification('Login successful! Welcome back.', 'success');
    
    // Clear form
    e.target.reset();
}

function handleRegistration(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Basic validation
    const password = formData.get('reg-password');
    const confirmPassword = formData.get('reg-confirm-password');
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    // Show success message
    showNotification('Registration successful! Welcome to the alumni network.', 'success');
    
    // Clear form
    e.target.reset();
}

function handleEventRegistration(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    showNotification('Event registration submitted successfully!', 'success');
    e.target.reset();
}

function handleStorySubmission(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    showNotification('Your story has been submitted for review. Thank you for sharing!', 'success');
    e.target.reset();
}

function handleResumeUpload(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    showNotification('Resume uploaded successfully to our database!', 'success');
    e.target.reset();
    
    // Hide file name
    const fileName = document.getElementById('file-name');
    if (fileName) fileName.classList.add('hidden');
}

function handleJobFilter(e) {
    e.preventDefault();
    loadJobListings(); // Reload with filters
    showNotification('Jobs filtered successfully!', 'info');
}

// ==============================================
// NOTIFICATION SYSTEM
// ==============================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 max-w-sm transform transition-all duration-300 translate-x-full`;
    
    // Set color based on type
    switch(type) {
        case 'success':
            notification.classList.add('bg-green-600', 'text-white');
            break;
        case 'error':
            notification.classList.add('bg-red-600', 'text-white');
            break;
        case 'warning':
            notification.classList.add('bg-yellow-600', 'text-white');
            break;
        default:
            notification.classList.add('bg-blue-600', 'text-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button class="ml-4 text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ==============================================
// DYNAMIC CONTENT LOADING (Backend Only)
// ==============================================
function loadDynamicContent() {
    loadUpcomingEvents();
    loadPastEvents();
    loadFeaturedAlumni();
    loadLatestNews();
    loadAlumniStories();
    loadJobListings();
    populateEventSelect();
}

// ==============================================
// EVENTS
// ==============================================
async function loadUpcomingEvents() {
    const container = document.getElementById("upcoming-events");
    const detailedContainer = document.getElementById("upcoming-events-container");

    try {
        const response = await fetch("http://localhost:8081/api/events/upcoming");
        const events = await response.json();

        // Homepage small widget
        if (container) {
            container.innerHTML = events.slice(0, 3).map(event => `
                <div class="flex items-center space-x-3">
                    <div class="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <i class="fas fa-calendar text-blue-600"></i>
                    </div>
                    <div>
                        <h4 class="font-medium text-gray-900">${event.title}</h4>
                        <p class="text-sm text-gray-500">${formatDate(event.date)}</p>
                    </div>
                </div>
            `).join("");
        }

        // Events page
        if (detailedContainer) {
            detailedContainer.innerHTML = events.map(event => `
                <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
                    <img src="${event.image || "images/default-event.jpg"}" alt="${event.title}" class="w-full h-48 object-cover">
                    <div class="p-6">
                        <div class="flex items-center justify-between mb-4">
                            <span class="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">${event.category || "General"}</span>
                            <span class="text-sm text-gray-500">${formatDate(event.date)}</span>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-3">${event.title}</h3>
                        <p class="text-gray-600 mb-4">${event.description || "No description available."}</p>
                        <div class="flex items-center justify-between">
                            <div class="flex items-center text-sm text-gray-500">
                                <i class="fas fa-map-marker-alt mr-1"></i>${event.location || "TBA"}
                            </div>
                            <a href="#registration" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                                Register
                            </a>
                        </div>
                    </div>
                </div>
            `).join("");
        }
    } catch (error) {
        console.error("❌ Error loading upcoming events:", error);
    }
}

async function loadPastEvents() {
    const pastEventsContainer = document.getElementById("past-events-container");
    if (!pastEventsContainer) return;

    try {
        const response = await fetch("http://localhost:8081/api/events/past");
        const events = await response.json();

        pastEventsContainer.innerHTML = events.map(event => `
            <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <h3 class="text-xl font-bold text-gray-900 mb-2">${event.title}</h3>
                <p class="text-gray-600 mb-2">${event.description}</p>
                <p class="text-sm text-gray-500">📅 ${formatDate(event.date)} | 📍 ${event.location}</p>
            </div>
        `).join("");
    } catch (error) {
        console.error("❌ Error loading past events:", error);
    }
}

// ==============================================
// POPULATE EVENT SELECT (Dropdown in Registration Form)
// ==============================================
async function populateEventSelect() {
    const select = document.getElementById("event-select");
    if (!select) return;

    try {
        const response = await fetch("http://localhost:8081/api/events/upcoming");
        const events = await response.json();

        events.forEach(event => {
            const option = document.createElement("option");
            option.value = event.id || event.title;
            option.textContent = `${event.title} - ${formatDate(event.date)}`;
            select.appendChild(option);
        });
    } catch (error) {
        console.error("❌ Error populating event select:", error);
    }
}

// ==============================================
// OTHER DATA LOADERS (Replace with your backend APIs)
// ==============================================
async function loadFeaturedAlumni() {
    // example: GET http://localhost:8081/api/alumni/featured
}

async function loadLatestNews() {
    // example: GET http://localhost:8081/api/news/latest
}

async function loadAlumniStories() {
    // example: GET http://localhost:8081/api/alumni/stories
}

async function loadJobListings() {
    // example: GET http://localhost:8081/api/jobs
}


// ==============================================
// UTILITY FUNCTIONS
// ==============================================

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Handle window resize for mobile menu
window.addEventListener('resize', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    
    if (window.innerWidth >= 768 && mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        if (mobileMenuButton) {
            mobileMenuButton.innerHTML = '<i class="fas fa-bars text-xl"></i>';
        }
    }
});

  fetch("events.json")
    .then(response => response.json())
    .then(data => {
      const upcomingContainer = document.getElementById("upcoming-events");
      const today = new Date();

      // Filter only future events
      const upcomingEvents = data.events.filter(event => new Date(event.date) >= today);

      if (upcomingEvents.length === 0) {
        upcomingContainer.innerHTML =
          '<div class="text-gray-500 italic">No upcoming events at the moment.</div>';
      } else {
        // Show top 3 events
        upcomingContainer.innerHTML = upcomingEvents
          .slice(0, 3)
          .map(
            event => `
            <div class="p-3 border rounded-lg hover:bg-gray-50 transition">
              <h4 class="font-semibold text-gray-800">${event.title}</h4>
              <p class="text-sm text-gray-600">
                ${new Date(event.date).toDateString()} · ${event.location}
              </p>
            </div>
          `
          )
          .join("");
      }
    })
    .catch(error => {
      console.error("Error loading events:", error);
      document.getElementById("upcoming-events").innerHTML =
        '<div class="text-red-500 italic">Failed to load events.</div>';
    });



    // ==============================================
    // FORM HANDLERS
    // ==============================================

    function initFormHandlers() {
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }

        const registrationForm = document.getElementById('registration-form');
        if (registrationForm) {
            registrationForm.addEventListener('submit', handleRegistration);
        }

        const eventForm = document.getElementById('event-registration-form');
        if (eventForm) {
            eventForm.addEventListener('submit', handleEventRegistration);
        }

        const storyForm = document.getElementById('story-submission-form');
        if (storyForm) {
            storyForm.addEventListener('submit', handleStorySubmission);
        }

        const resumeForm = document.getElementById('resume-upload-form');
        if (resumeForm) {
            resumeForm.addEventListener('submit', handleResumeUpload);
        }

        const filterBtn = document.getElementById('filter-jobs-btn');
        if (filterBtn) {
            filterBtn.addEventListener('click', handleJobFilter);
        }
    }

    // ==============================================
    // LOGIN HANDLER (connects to Spring Boot backend)
    // ==============================================
    async function handleLogin(e) {
        e.preventDefault();

        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        try {
            const response = await fetch("http://localhost:8081/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.text();

            if (response.ok) {
                showNotification("✅ " + data, "success");
                e.target.reset();

                // Redirect to homepage after successful login
                setTimeout(() => {
                    window.location.href = "index.html";
                }, 1200);
            } else {
                showNotification("❌ " + data, "error");
            }
        } catch (error) {
            console.error(error);
            showNotification("❌ Login failed. Server not reachable.", "error");
        }
    }

    // ==============================================
    // REGISTRATION HANDLER (connects to backend)
    // ==============================================
    async function handleRegistration(e) {
        e.preventDefault();

        const email = document.getElementById("reg-email").value;
        const password = document.getElementById("reg-password").value;
        const confirmPassword = document.getElementById("reg-confirm-password").value;

        if (password !== confirmPassword) {
            showNotification("Passwords do not match!", "error");
            return;
        }

        try {
            const response = await fetch("http://localhost:8081/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.text();

            if (response.ok) {
                showNotification("✅ " + data, "success");
                e.target.reset();

                // Switch to login tab after successful registration
                document.getElementById("login-tab").click();
            } else {
                showNotification("❌ " + data, "error");
            }
        } catch (error) {
            console.error(error);
            showNotification("❌ Registration failed. Server not reachable.", "error");
        }
    }




// ==============================================
// EVENT DATA LOADING FUNCTIONALITY
// ==============================================

// async function loadEventData() {
//     const upcomingEventsContainer = document.getElementById('upcoming-events');
//     const pastEventsContainer = document.getElementById('past-events');

//     if (upcomingEventsContainer && pastEventsContainer) {
//         try {
//             const response = await fetch('data/events.json');
//             const data = await response.json();
//             const currentDate = new Date();

//             // Filter upcoming and past events
//             const upcomingEvents = data.events.filter(event => !event.isPast && new Date(event.date) >= currentDate).slice(0, 6);
//             const pastEvents = data.events.filter(event => event.isPast || new Date(event.date) < currentDate).slice(0, 6);

//             // Render upcoming events
//             upcomingEventsContainer.innerHTML = upcomingEvents.map(event => `
//                 <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
//                     <h3 class="text-xl font-bold text-gray-900 mb-2">${event.title}</h3>
//                     <p class="text-blue-600 mb-2">${event.location}</p>
//                     <div class="flex items-center text-sm text-gray-500 mb-3">
//                         <i class="fas fa-calendar-alt mr-1"></i>
//                         ${formatDate(event.date)} at ${event.time}
//                     </div>
//                     <p class="text-gray-600 mb-4">${event.description.substring(0, 100)}...</p>
//                     <a href="#registration" class="btn-primary">Register Now</a>
//                 </div>
//             `).join('');

//             // Render past events
//             pastEventsContainer.innerHTML = pastEvents.map(event => `
//                 <div class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
//                     <h3 class="text-xl font-bold text-gray-900 mb-2">${event.title}</h3>
//                     <p class="text-blue-600 mb-2">${event.location}</p>
//                     <div class="flex items-center text-sm text-gray-500 mb-3">
//                         <i class="fas fa-calendar-alt mr-1"></i>
//                         ${formatDate(event.date)} at ${event.time}
//                     </div>
//                     <p class="text-gray-600 mb-4">${event.description.substring(0, 100)}...</p>
//                 </div>
//             `).join('');
//         } catch (error) {
//             console.error('Error loading events:', error);
//         }
//     }
// }

// // Update DOMContentLoaded to include loadEventData
// document.addEventListener('DOMContentLoaded', function() {
//     initMobileNavigation();
//     initPortalFormToggle();
//     initPasswordToggle();
//     initFileUpload();
//     initFormHandlers();
//     loadDynamicContent();
//     loadEventData(); // Add this line
// });
