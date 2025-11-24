// Router and Navigation System
        class Router {
            constructor() {
                this.routes = {
                    'home': document.getElementById('home'),
                    'about': document.getElementById('about'),
                    'services': document.getElementById('services'),
                    'dashboard': document.getElementById('dashboard'),
                    'contact': document.getElementById('contact')
                };
                this.currentPage = 'home';
                this.init();
            }

            init() {
                // Add click listeners to navigation links
                document.querySelectorAll('.nav-links li').forEach(link => {
                    link.addEventListener('click', (e) => {
                        const page = e.target.getAttribute('data-page');
                        this.navigateTo(page);
                    });
                });

                // Initialize dashboard animations
                this.initDashboard();
                
                // Initialize contact form
                this.initContactForm();
            }

            navigateTo(page) {
                if (this.routes[page] && page !== this.currentPage) {
                    // Hide current page
                    this.routes[this.currentPage].classList.remove('active');
                    
                    // Show new page
                    this.routes[page].classList.add('active');
                    
                    // Update navigation
                    document.querySelectorAll('.nav-links li').forEach(link => {
                        link.classList.remove('active');
                    });
                    document.querySelector(`[data-page="${page}"]`).classList.add('active');
                    
                    this.currentPage = page;
                    
                    // Scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    
                    // Page-specific initialization
                    if (page === 'dashboard') {
                        this.animateDashboardMetrics();
                    }
                }
            }

            initDashboard() {
                // Simulate real-time data updates
                setInterval(() => {
                    if (this.currentPage === 'dashboard') {
                        this.updateDashboardMetrics();
                    }
                }, 5000);
            }

            animateDashboardMetrics() {
                const metrics = {
                    activeUsers: { start: 0, end: 1247, suffix: '' },
                    revenue: { start: 0, end: 89432, suffix: '', prefix: '$' },
                    projects: { start: 0, end: 156, suffix: '' },
                    uptime: { start: 0, end: 99.9, suffix: '%' }
                };

                Object.keys(metrics).forEach(key => {
                    const element = document.getElementById(key);
                    const metric = metrics[key];
                    let current = metric.start;
                    const increment = metric.end / 50;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= metric.end) {
                            current = metric.end;
                            clearInterval(timer);
                        }
                        
                        let value = key === 'uptime' ? current.toFixed(1) : Math.floor(current);
                        if (key === 'revenue') {
                            value = value.toLocaleString();
                        }
                        
                        element.textContent = `${metric.prefix || ''}${value}${metric.suffix}`;
                    }, 50);
                });
            }

            updateDashboardMetrics() {
                // Simulate live data updates
                const activeUsers = document.getElementById('activeUsers');
                const currentUsers = parseInt(activeUsers.textContent.replace(',', ''));
                const change = Math.floor(Math.random() * 20 - 10); // -10 to +10
                const newUsers = Math.max(1000, currentUsers + change);
                activeUsers.textContent = newUsers.toLocaleString();
            }

            initContactForm() {
                const form = document.getElementById('contactForm');
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleFormSubmit();
                });
            }

            async handleFormSubmit() {
                const submitBtn = document.querySelector('.submit-btn');
                const submitText = document.getElementById('submitText');
                const submitLoading = document.getElementById('submitLoading');
                
                // Show loading state
                submitText.style.display = 'none';
                submitLoading.style.display = 'inline-block';
                submitBtn.disabled = true;
                
                // Simulate form submission
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Reset form and show success
                document.getElementById('contactForm').reset();
                submitText.textContent = 'Message Sent! ✓';
                submitText.style.display = 'inline';
                submitLoading.style.display = 'none';
                submitBtn.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitText.textContent = 'Send Message';
                    submitBtn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
                    submitBtn.disabled = false;
                }, 3000);
            }
        }

        // Global navigation function
        function navigateTo(page) {
            window.router.navigateTo(page);
        }

        // Initialize the application
        document.addEventListener('DOMContentLoaded', () => {
            window.router = new Router();
            
            // Add smooth scrolling to CTA button
            document.querySelector('.cta-button').addEventListener('click', (e) => {
                e.preventDefault();
                navigateTo('services');
            });
            
            // Add some interactive effects
            document.querySelectorAll('.feature-card, .service-item').forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.transform = 'translateY(-10px) scale(1.02)';
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'translateY(0) scale(1)';
                });
            });
            
            // Parallax effect for hero section
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const hero = document.querySelector('.hero');
                if (hero && window.router.currentPage === 'home') {
                    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
            });
            
            // Dynamic greeting based on time
            const hour = new Date().getHours();
            let greeting = 'Welcome to';
            if (hour < 12) greeting = 'Good Morning! Welcome to';
            else if (hour < 18) greeting = 'Good Afternoon! Welcome to';
            else greeting = 'Good Evening! Welcome to';
            
            document.querySelector('.hero h1').textContent = `${greeting} TechFlow Solutions`;
        });

        // Service Worker simulation for PWA feel
        if ('serviceWorker' in navigator) {
            console.log('Professional Web Portal - Ready for Production');
        }
