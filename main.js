let allResources = [];
let currentResources = [];
let currentFilter = 'all';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const categoryGrid = document.getElementById('categoryGrid');
const resourcesGrid = document.getElementById('resourcesGrid');
const sectionTitle = document.getElementById('sectionTitle');
const filterBtns = document.querySelectorAll('.filter-btn');

// Load data.json
fetch('data.json')
    .then(res => res.json())
    .then(data => {
        allResources = data;
        currentResources = allResources;
        renderResources(currentResources);
    })
    .catch(err => console.error('Error loading data.json:', err));

// Render resources
function renderResources(resources) {
    resourcesGrid.innerHTML = '';

    if (resources.length === 0) {
        resourcesGrid.innerHTML = '<p style="color: var(--text-secondary);">No resources found.</p>';
        return;
    }

    resources.forEach(res => {
        const card = document.createElement('div');
        card.className = 'resource-card';
        card.innerHTML = `
            <div class="resource-thumbnail">
                <img src="${res.thumbnail}" alt="${res.title}">
                <div class="play-overlay"><i class="fas fa-download"></i></div>
            </div>
            <div class="resource-info">
                <h3 class="resource-title">${res.title}</h3>
                <div class="resource-meta">
                    <span class="resource-size">${res.size || ''}</span>
                    <span class="resource-type">${res.type || ''}</span>
                </div>
                ${res.description ? `<p class="resource-description">${res.description}</p>` : ''}
                <a href="${res.link}" target="_blank">
                    <button class="download-btn">Download</button>
                </a>
            </div>
        `;
        resourcesGrid.appendChild(card);
    });
}

// Mobile menu toggle
menuToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
});

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter.toLowerCase().replace(/\s+/g, '');
        currentFilter = filter;

        if (filter === 'all') {
            currentResources = allResources;
            sectionTitle.textContent = 'All Resources';
        } else {
            currentResources = allResources.filter(r => (r.category || '').toLowerCase().replace(/\s+/g, '') === filter);
            sectionTitle.textContent = btn.textContent + ' Resources';
        }

        renderResources(currentResources);
    });
});

// Category grid click
categoryGrid?.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category.toLowerCase().replace(/\s+/g, '');
        currentFilter = category;
        currentResources = allResources.filter(r => (r.category || '').toLowerCase().replace(/\s+/g, '') === category);
        sectionTitle.textContent = card.querySelector('.category-title').textContent + ' Resources';

        filterBtns.forEach(b => b.classList.remove('active'));
        document.querySelector(`.filter-btn[data-filter="${category}"]`)?.classList.add('active');

        renderResources(currentResources);
        window.scrollTo({ top: resourcesGrid.offsetTop - 80, behavior: 'smooth' });
    });
});

// Search filter
searchInput?.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = currentResources.filter(r =>
        (r.title && r.title.toLowerCase().includes(query)) ||
        (r.description && r.description.toLowerCase().includes(query)) || // Include description in search
        (Array.isArray(r.tags) && r.tags.some(tag => tag.toLowerCase().includes(query)))
    );
    renderResources(filtered);
});