// Gigo Platform - Interactive Prototype JavaScript

// ============================================
// DATA - Sprint templates and sample data
// ============================================

const sprintTemplates = {
    instagram: {
        id: 'instagram',
        title: 'Instagram Reboot',
        category: 'marketing',
        icon: '📱',
        tag: 'Social Media',
        description: 'Complete Instagram content strategy and execution for your business',
        price: 120,
        duration: '10 hours',
        deliverables: [
            'Content audit of your current Instagram presence',
            'Content strategy document with posting calendar',
            '10 fully designed posts (images + graphics)',
            'Captions for all posts with relevant hashtags',
            'Bio optimization recommendations',
            'One round of revisions'
        ],
        skills: ['Social Media', 'Content Creation', 'Canva', 'Copywriting'],
        business: { name: 'Your Business', type: 'Local Business' }
    },
    tiktok: {
        id: 'tiktok',
        title: 'TikTok Starter Pack',
        category: 'marketing',
        icon: '🎬',
        tag: 'Video',
        description: 'Everything you need to launch your TikTok presence',
        price: 150,
        duration: '10 hours',
        deliverables: [
            '5 video concepts tailored to your business',
            'Full scripts for each video',
            'Shot-by-shot storyboards',
            'Trending sounds and hashtag research',
            'Editing templates you can reuse',
            'Basic analytics setup guide'
        ],
        skills: ['Video Editing', 'TikTok', 'Content Strategy', 'Scripting'],
        business: { name: 'Your Business', type: 'Local Business' }
    },
    website: {
        id: 'website',
        title: 'Landing Page',
        category: 'web',
        icon: '🌐',
        tag: 'Web',
        description: 'Professional one-page website for your business',
        price: 180,
        duration: '10 hours',
        deliverables: [
            'Custom landing page design',
            'Built in Webflow, Wix, or WordPress',
            'Mobile-responsive layout',
            'Professional copywriting',
            'Basic SEO optimization',
            'Contact form integration',
            'One round of revisions'
        ],
        skills: ['Web Design', 'Webflow', 'Copywriting', 'SEO'],
        business: { name: 'Your Business', type: 'Local Business' }
    },
    translation: {
        id: 'translation',
        title: 'Menu + Google Maps',
        category: 'translation',
        icon: '🌍',
        tag: 'Translation',
        description: 'Multilingual menu and Google Business optimization',
        price: 100,
        duration: '10 hours',
        deliverables: [
            'Full menu translation (EN/ES/CAT)',
            'Cultural adaptation of descriptions',
            'Google Business profile optimization',
            'Updated business hours and info',
            'Response templates for reviews (3 languages)',
            'QR code menu setup'
        ],
        skills: ['Translation', 'Catalan', 'English', 'Spanish', 'Google Business'],
        business: { name: 'Your Business', type: 'Restaurant/Café' }
    },
    excel: {
        id: 'excel',
        title: 'Excel Dashboard',
        category: 'data',
        icon: '📊',
        tag: 'Data',
        description: 'Transform your messy data into actionable insights',
        price: 130,
        duration: '10 hours',
        deliverables: [
            'Data cleanup and organization',
            'Automated Excel dashboard',
            'Key metrics visualization',
            'Interactive charts and graphs',
            'Documentation for updates',
            'One training session (30 min)'
        ],
        skills: ['Excel', 'Data Analysis', 'Visualization', 'Google Sheets'],
        business: { name: 'Your Business', type: 'Local Business' }
    },
    design: {
        id: 'design',
        title: 'Brand Refresh',
        category: 'design',
        icon: '🎨',
        tag: 'Design',
        description: 'Modernize your brand identity',
        price: 160,
        duration: '10 hours',
        deliverables: [
            'Logo variations (3 options)',
            'Color palette with codes',
            'Typography recommendations',
            '5 social media templates',
            'Brand guidelines document',
            'Source files included'
        ],
        skills: ['Graphic Design', 'Branding', 'Canva', 'Adobe Creative Suite'],
        business: { name: 'Your Business', type: 'Local Business' }
    }
};

// Sample active sprints (posted by businesses)
const activeSprints = [
    {
        id: 1,
        templateId: 'instagram',
        title: 'Instagram Content for Cozy Café',
        business: { name: 'Café del Born', type: 'Coffee Shop', neighborhood: 'El Born' },
        price: 120,
        deadline: '1 week',
        applicants: 5,
        posted: '2 days ago'
    },
    {
        id: 2,
        templateId: 'tiktok',
        title: 'TikTok Launch for Fitness Studio',
        business: { name: 'FitZone BCN', type: 'Gym', neighborhood: 'Eixample' },
        price: 150,
        deadline: '1 week',
        applicants: 3,
        posted: '1 day ago'
    },
    {
        id: 3,
        templateId: 'website',
        title: 'Website for Boutique Hotel',
        business: { name: 'Hotel Petit Raval', type: 'Hotel', neighborhood: 'El Raval' },
        price: 200,
        deadline: '2 weeks',
        applicants: 7,
        posted: '3 days ago'
    },
    {
        id: 4,
        templateId: 'translation',
        title: 'Menu Translation for Tapas Bar',
        business: { name: 'La Txapela', type: 'Restaurant', neighborhood: 'Gràcia' },
        price: 100,
        deadline: '1 week',
        applicants: 4,
        posted: '5 hours ago'
    },
    {
        id: 5,
        templateId: 'excel',
        title: 'Sales Dashboard for Retail Shop',
        business: { name: 'Barcelona Souvenirs', type: 'Retail', neighborhood: 'Barceloneta' },
        price: 130,
        deadline: '1 week',
        applicants: 2,
        posted: '1 day ago'
    },
    {
        id: 6,
        templateId: 'design',
        title: 'Brand Update for Yoga Studio',
        business: { name: 'Om Barcelona', type: 'Wellness', neighborhood: 'Poblenou' },
        price: 160,
        deadline: '2 weeks',
        applicants: 6,
        posted: '4 days ago'
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================

let currentUser = null;
let currentPage = 'landing';
let selectedTemplate = null;

// Check for saved user on load
function initializeApp() {
    const savedUser = localStorage.getItem('gigoUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }

    populateSprintsGrid();
    populateRecommendedSprints();
}

// ============================================
// PAGE NAVIGATION
// ============================================

function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show requested page
    const page = document.getElementById(`page-${pageName}`);
    if (page) {
        page.classList.add('active');
        currentPage = pageName;
        window.scrollTo(0, 0);
    }
}

// ============================================
// MODAL MANAGEMENT
// ============================================

function openModal(modalId) {
    document.getElementById('modalOverlay').classList.add('active');
    document.getElementById(`modal-${modalId}`).classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

function switchModal(modalId) {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.getElementById(`modal-${modalId}`).classList.add('active');
}

function showSuccessModal(title, message) {
    document.getElementById('successTitle').textContent = title;
    document.getElementById('successMessage').textContent = message;
    openModal('success');
}

// ============================================
// AUTHENTICATION
// ============================================

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;

    // Simulate login - check if it's a business or student email
    const isBusiness = email.includes('@business') || email.includes('@cafe') || email.includes('@hotel');

    currentUser = {
        type: isBusiness ? 'business' : 'student',
        email: email,
        name: isBusiness ? 'Café Raval' : 'Maria Santos',
        school: isBusiness ? null : 'ESADE Business School'
    };

    localStorage.setItem('gigoUser', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    closeModal();

    // Redirect to appropriate dashboard
    showPage(isBusiness ? 'business-dashboard' : 'dashboard');
}

function handleStudentSignup(event) {
    event.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const school = document.getElementById('signupSchool').value;

    currentUser = {
        type: 'student',
        email: email,
        name: name,
        school: getSchoolName(school)
    };

    localStorage.setItem('gigoUser', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    closeModal();

    showSuccessModal('Welcome to Gigo!', 'Your student account has been created. Start browsing sprints!');
    setTimeout(() => {
        closeModal();
        showPage('dashboard');
    }, 2000);
}

function handleBusinessSignup(event) {
    event.preventDefault();

    const name = document.getElementById('bizName').value;
    const email = document.getElementById('bizEmail').value;
    const bizType = document.getElementById('bizType').value;
    const neighborhood = document.getElementById('bizNeighborhood').value;

    currentUser = {
        type: 'business',
        email: email,
        name: name,
        businessType: bizType,
        neighborhood: neighborhood
    };

    localStorage.setItem('gigoUser', JSON.stringify(currentUser));
    updateUIForLoggedInUser();
    closeModal();

    showSuccessModal('Welcome to Gigo!', 'Your business account has been created. Post your first sprint!');
    setTimeout(() => {
        closeModal();
        showPage('business-dashboard');
    }, 2000);
}

function logout() {
    currentUser = null;
    localStorage.removeItem('gigoUser');
    updateUIForLoggedOutUser();
    showPage('landing');
}

function updateUIForLoggedInUser() {
    document.getElementById('navAuth').style.display = 'none';
    document.getElementById('navUser').style.display = 'flex';
    document.getElementById('userName').textContent = currentUser.name;

    // Update dashboard elements
    if (currentUser.type === 'student') {
        document.getElementById('dashboardName').textContent = currentUser.name;
        document.getElementById('welcomeName').textContent = currentUser.name.split(' ')[0];
        document.getElementById('dashboardAvatar').textContent = getInitials(currentUser.name);
    }
}

function updateUIForLoggedOutUser() {
    document.getElementById('navAuth').style.display = 'flex';
    document.getElementById('navUser').style.display = 'none';
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

function getSchoolName(code) {
    const schools = {
        'esade': 'ESADE Business School',
        'upf': 'Universitat Pompeu Fabra',
        'uab': 'Universitat Autònoma de Barcelona',
        'ub': 'Universitat de Barcelona',
        'iese': 'IESE Business School',
        'other': 'Other University'
    };
    return schools[code] || 'University';
}

// ============================================
// SPRINTS FUNCTIONALITY
// ============================================

function populateSprintsGrid() {
    const grid = document.getElementById('sprintsGrid');
    if (!grid) return;

    grid.innerHTML = activeSprints.map(sprint => {
        const template = sprintTemplates[sprint.templateId];
        return `
            <div class="sprint-card" onclick="showSprintDetail('${sprint.id}', true)">
                <div class="sprint-icon">${template.icon}</div>
                <span class="sprint-tag">${template.tag}</span>
                <h3>${sprint.title}</h3>
                <p>${sprint.business.name} · ${sprint.business.neighborhood}</p>
                <div class="sprint-meta">
                    <span class="price">€${sprint.price}</span>
                    <span class="duration">${sprint.applicants} applicants</span>
                </div>
            </div>
        `;
    }).join('');
}

function populateRecommendedSprints() {
    const container = document.getElementById('recommendedSprints');
    if (!container) return;

    // Show first 3 sprints as recommendations
    container.innerHTML = activeSprints.slice(0, 3).map(sprint => {
        const template = sprintTemplates[sprint.templateId];
        return `
            <div class="sprint-card" onclick="showSprintDetail('${sprint.id}', true)">
                <div class="sprint-icon">${template.icon}</div>
                <span class="sprint-tag">${template.tag}</span>
                <h3>${sprint.title}</h3>
                <p>${sprint.business.name}</p>
                <div class="sprint-meta">
                    <span class="price">€${sprint.price}</span>
                    <span class="duration">${template.duration}</span>
                </div>
            </div>
        `;
    }).join('');
}

function filterSprints(category) {
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    const grid = document.getElementById('sprintsGrid');

    const filteredSprints = category === 'all'
        ? activeSprints
        : activeSprints.filter(sprint => {
            const template = sprintTemplates[sprint.templateId];
            return template.category === category;
        });

    grid.innerHTML = filteredSprints.map(sprint => {
        const template = sprintTemplates[sprint.templateId];
        return `
            <div class="sprint-card" onclick="showSprintDetail('${sprint.id}', true)">
                <div class="sprint-icon">${template.icon}</div>
                <span class="sprint-tag">${template.tag}</span>
                <h3>${sprint.title}</h3>
                <p>${sprint.business.name} · ${sprint.business.neighborhood}</p>
                <div class="sprint-meta">
                    <span class="price">€${sprint.price}</span>
                    <span class="duration">${sprint.applicants} applicants</span>
                </div>
            </div>
        `;
    }).join('');
}

function showSprintDetail(sprintId, isActiveSprint = false) {
    let sprint, template;

    if (isActiveSprint) {
        sprint = activeSprints.find(s => s.id == sprintId);
        template = sprintTemplates[sprint.templateId];
    } else {
        template = sprintTemplates[sprintId];
        sprint = {
            title: template.title,
            business: template.business,
            price: template.price,
            deadline: '1 week'
        };
    }

    const detailContainer = document.getElementById('sprintDetail');
    detailContainer.innerHTML = `
        <div class="sprint-detail-header">
            <span class="sprint-tag">${template.tag}</span>
            <h1>${sprint.title || template.title}</h1>
            <div class="sprint-detail-meta">
                <div class="meta-item">
                    <span>💰</span>
                    <strong>€${sprint.price || template.price}</strong>
                </div>
                <div class="meta-item">
                    <span>⏱️</span>
                    <strong>${template.duration}</strong>
                </div>
                <div class="meta-item">
                    <span>📅</span>
                    <strong>${sprint.deadline}</strong> deadline
                </div>
            </div>
        </div>

        <div class="sprint-detail-section">
            <h3>About This Sprint</h3>
            <p>${template.description}</p>
        </div>

        <div class="sprint-detail-section">
            <h3>Deliverables</h3>
            <ul class="deliverables-list">
                ${template.deliverables.map(d => `<li>${d}</li>`).join('')}
            </ul>
        </div>

        <div class="sprint-detail-section">
            <h3>Skills Needed</h3>
            <div class="candidate-skills">
                ${template.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
            </div>
        </div>

        <div class="sprint-detail-section">
            <h3>Posted By</h3>
            <div class="business-card">
                <div class="avatar business-avatar">${getInitials(sprint.business.name)}</div>
                <div class="business-info">
                    <h4>${sprint.business.name}</h4>
                    <p>${sprint.business.type}${sprint.business.neighborhood ? ' · ' + sprint.business.neighborhood : ''}</p>
                </div>
            </div>
        </div>

        <div class="sprint-detail-cta">
            <div>
                <div class="cta-price">€${sprint.price || template.price} <span>/ sprint</span></div>
            </div>
            <button class="btn btn-primary btn-large" onclick="openApplyModal('${template.title}', ${sprint.price || template.price})">
                Apply Now
            </button>
        </div>
    `;

    showPage('sprint-detail');
}

function openApplyModal(title, price) {
    if (!currentUser) {
        openModal('signup');
        return;
    }

    if (currentUser.type === 'business') {
        alert('Please log in as a student to apply for sprints.');
        return;
    }

    document.getElementById('applySprintInfo').innerHTML = `
        <h4>${title}</h4>
        <p>€${price} · 10 hours · 1 week deadline</p>
    `;

    openModal('apply');
}

function submitApplication(event) {
    event.preventDefault();
    closeModal();
    showSuccessModal('Application Submitted!', 'The business will review your application and get back to you within 48 hours.');
}

// ============================================
// HOW IT WORKS PAGE
// ============================================

function showHiwTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.hiw-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');

    // Show/hide content
    document.getElementById('hiw-student').style.display = tab === 'student' ? 'block' : 'none';
    document.getElementById('hiw-business').style.display = tab === 'business' ? 'block' : 'none';
}

// ============================================
// POST SPRINT (BUSINESS)
// ============================================

function selectTemplate(templateId) {
    // Update template cards
    document.querySelectorAll('.template-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    selectedTemplate = templateId;

    // Show form
    const form = document.getElementById('postSprintForm');
    form.style.display = 'block';

    // Pre-fill if template selected
    if (templateId !== 'custom' && sprintTemplates[templateId]) {
        const template = sprintTemplates[templateId];
        document.getElementById('sprintTitle').value = template.title + ' for my business';
        document.getElementById('sprintDeliverables').value = template.deliverables.join('\n');
        document.getElementById('sprintBudget').value = template.price;
    } else {
        document.getElementById('sprintTitle').value = '';
        document.getElementById('sprintDeliverables').value = '';
        document.getElementById('sprintBudget').value = '';
    }

    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth' });
}

function submitSprint(event) {
    event.preventDefault();

    if (!currentUser) {
        openModal('signup-business');
        return;
    }

    showSuccessModal('Sprint Posted!', 'Your sprint is now live. Students will start applying soon!');

    setTimeout(() => {
        closeModal();
        showPage('business-dashboard');
    }, 2000);
}

// ============================================
// DASHBOARD FUNCTIONALITY
// ============================================

function showDashboardTab(tabName) {
    // Update nav
    document.querySelectorAll('.dashboard-nav a').forEach(a => a.classList.remove('active'));
    event.target.classList.add('active');

    // Update tabs
    document.querySelectorAll('.dashboard-tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`tab-${tabName}`).classList.add('active');
}

function showBusinessTab(tabName) {
    // Update nav
    document.querySelectorAll('.dashboard-nav a').forEach(a => a.classList.remove('active'));
    event.target.classList.add('active');

    // Update tabs
    document.querySelectorAll('.dashboard-tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`btab-${tabName}`).classList.add('active');
}

function openSubmitModal() {
    openModal('submit');
}

function submitDeliverables(event) {
    event.preventDefault();
    closeModal();
    showSuccessModal('Deliverables Submitted!', 'The business will review your work. Payment will be released upon approval.');
}

function selectCandidate(candidateName) {
    showSuccessModal('Candidate Selected!', `Great choice! We've notified ${candidateName.charAt(0).toUpperCase() + candidateName.slice(1)} and they'll begin work soon. Payment has been moved to escrow.`);
}

function viewStudentProfile() {
    showSuccessModal('Portfolio Preview', 'In the full version, this would open the student\'s complete portfolio and work samples.');
}

function saveProfile(event) {
    event.preventDefault();
    showSuccessModal('Profile Saved!', 'Your changes have been saved successfully.');
}

// ============================================
// WAITLIST
// ============================================

function submitWaitlist(event) {
    event.preventDefault();

    const email = document.getElementById('waitlistEmail').value;
    const type = document.getElementById('waitlistType').value;

    // Increment counter (simulated)
    const countEl = document.getElementById('waitlistCount');
    const currentCount = parseInt(countEl.textContent);
    countEl.textContent = currentCount + 1;

    // Clear form
    document.getElementById('waitlistEmail').value = '';

    showSuccessModal('You\'re on the list!', `Thanks for joining! We'll notify you when Gigo launches in Barcelona.`);
}

// ============================================
// MOBILE MENU
// ============================================

function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    const navAuth = document.getElementById('navAuth');

    navLinks.classList.toggle('mobile-open');
    navAuth.classList.toggle('mobile-open');
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', initializeApp);

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
