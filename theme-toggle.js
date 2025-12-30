// Theme Toggle Functionality
const themeToggle = {
    init() {
        this.createToggle();
        this.loadTheme();
        this.attachListeners();
    },

    createToggle() {
        const toggle = document.createElement('div');
        toggle.className = 'theme-toggle-wrapper';
        toggle.innerHTML = `
            <button class="theme-settings-btn" title="Theme Settings">⚙️</button>
            <div class="theme-options">
                <button class="theme-btn" data-theme="normal" title="Normal Mode">🎨</button>
                <button class="theme-btn" data-theme="light" title="Light Mode">☀️</button>
                <button class="theme-btn" data-theme="dark" title="Dark Mode">🌙</button>
            </div>
        `;
        document.querySelector('.nav-content').appendChild(toggle);
    },

    loadTheme() {
        const saved = localStorage.getItem('theme') || 'normal';
        this.setTheme(saved);
    },

    setTheme(theme) {
        document.body.className = document.body.className.replace(/\b(light|dark|normal)-theme\b/g, '');
        document.body.classList.add(`${theme}-theme`);

        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === theme);
        });

        localStorage.setItem('theme', theme);
        
        // Close dropdown after selection
        document.querySelector('.theme-options').classList.remove('show');
    },

    attachListeners() {
        const settingsBtn = document.querySelector('.theme-settings-btn');
        const options = document.querySelector('.theme-options');
        
        settingsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            options.classList.toggle('show');
        });

        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', () => this.setTheme(btn.dataset.theme));
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.theme-toggle-wrapper')) {
                options.classList.remove('show');
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => themeToggle.init());
