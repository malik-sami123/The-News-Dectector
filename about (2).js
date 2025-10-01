 // Initialize Swiper
        const swiper = new Swiper('.hero-slider', {
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            effect: 'slide',
            speed: 800,
        });

        // Live Dashboard Functionality
        let dashboardCounters = {
            articlesProcessed: 12847,
            fakeDetected: 342,
            countriesMonitored: 195,
            usersProtected: 2847293
        };

        // Animate counters
        function animateCounter(elementId, targetValue, duration = 2000) {
            const element = document.getElementById(elementId);
            if (!element) return;
            
            let startValue = 0;
            const startTime = performance.now();
            
            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                const currentValue = Math.floor(startValue + (targetValue - startValue) * progress);
                element.textContent = currentValue.toLocaleString();
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }
            requestAnimationFrame(updateCounter);
        }

        // Update live counters periodically
        function updateLiveCounters() {
            dashboardCounters.articlesProcessed += Math.floor(Math.random() * 5) + 1;
            dashboardCounters.fakeDetected += Math.floor(Math.random() * 2);
            dashboardCounters.usersProtected += Math.floor(Math.random() * 50) + 10;
            
            document.getElementById('articlesProcessed').textContent = dashboardCounters.articlesProcessed.toLocaleString();
            document.getElementById('fakeDetected').textContent = dashboardCounters.fakeDetected.toLocaleString();
            document.getElementById('countriesMonitored').textContent = dashboardCounters.countriesMonitored.toLocaleString();
            document.getElementById('usersProtected').textContent = dashboardCounters.usersProtected.toLocaleString();
        }

        // Fetch live news (with fallback)
        async function fetchLiveNews() {
            const fallbackNews = [
                "Breaking: AI system detects coordinated misinformation campaign across 12 countries",
                "Alert: False climate data being circulated on social media platforms",
                "Update: Celebrity death hoax debunked within 30 seconds of publication",
                "Notice: Health misinformation spike detected in trending topics",
                "Warning: Election-related false claims identified and flagged"
            ];

            try {
                // Try to fetch real news (Note: You'll need to get a free API key from newsapi.org)
                const response = await fetch('https://newsapi.org/v2/top-headlines?country=us&apiKey=YOUR_API_KEY');
                if (response.ok) {
                    const data = await response.json();
                    const headlines = data.articles.slice(0, 5).map(article => 
                        `Analyzing: ${article.title}`
                    );
                    return headlines;
                }
            } catch (error) {
                console.log('Using fallback news data');
            }
            
            return fallbackNews;
        }

        // Update news ticker
        async function updateNewsTicker() {
            const news = await fetchLiveNews();
            const ticker = document.getElementById('newsTicker');
            ticker.textContent = news.join(' • ');
        }

        // Update trending topics
        function updateTrendingTopics() {
            const topics = [
                { topic: "Climate Change Research", accuracy: "94.2%", status: "verified" },
                { topic: "Election Security Updates", accuracy: "87.8%", status: "monitoring" },
                { topic: "Health Guidelines", accuracy: "96.7%", status: "verified" },
                { topic: "Economic Forecasts", accuracy: "89.3%", status: "reviewing" },
                { topic: "Technology Breakthroughs", accuracy: "92.1%", status: "verified" }
            ];

            const container = document.getElementById('trendingTopics');
            container.innerHTML = topics.map(item => `
                <div class="trending-item">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <strong style="color: var(--light-gray);">${item.topic}</strong>
                            <div style="font-size: 0.9rem; color: #888; margin-top: 5px;">
                                Status: ${item.status}
                            </div>
                        </div>
                        <span class="accuracy-badge">${item.accuracy}</span>
                    </div>
                </div>
            `).join('');
        }

        // Initialize dashboard
        function initializeDashboard() {
            // Animate counters from 0 to target values
            animateCounter('articlesProcessed', dashboardCounters.articlesProcessed);
            animateCounter('fakeDetected', dashboardCounters.fakeDetected);
            animateCounter('countriesMonitored', dashboardCounters.countriesMonitored);
            animateCounter('usersProtected', dashboardCounters.usersProtected);
            
            // Update trending topics
            updateTrendingTopics();
            
            // Update news ticker
            updateNewsTicker();
            
            // Set up periodic updates
            setInterval(updateLiveCounters, 5000); // Update every 5 seconds
            setInterval(updateNewsTicker, 30000); // Update every 30 seconds
            setInterval(updateTrendingTopics, 45000); // Update every 45 seconds
        }

        // Animated counter for stats section
        function animateStatCounter(element, target, duration = 2000) {
            if (!element) return;
            
            let start = 0;
            const startTime = performance.now();
            
            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                const currentValue = Math.floor(start + (target - start) * progress);
                element.textContent = currentValue.toLocaleString();
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }
            requestAnimationFrame(updateCounter);
        }

        // Initialize stats counters when page loads
        function initializeStatsCounters() {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateStatCounter(stat, target);
            });
        }

        // Contact form handling
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            setTimeout(() => {
                // Reset form
                this.reset();
                
                // Show success modal
                const successModal = new bootstrap.Modal(document.getElementById('contactSuccessModal'));
                successModal.show();
            }, 500);
        });

        // Team member modal function
        function showTeamMember(name, role, description) {
            document.getElementById('teamModalTitle').textContent = name;
            document.getElementById('teamModalRole').textContent = role;
            document.getElementById('teamModalDescription').textContent = description;
            
            const teamModal = new bootstrap.Modal(document.getElementById('teamModal'));
            teamModal.show();
        }

        // Success story modal function
        function showSuccessStory(title, description) {
            document.getElementById('successModalTitle').textContent = title;
            document.getElementById('successModalDescription').textContent = description;
            
            const successModal = new bootstrap.Modal(document.getElementById('successModal'));
            successModal.show();
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Navbar background on scroll
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar-custom');
            if (window.scrollY > 50) {
                navbar.style.backgroundColor = 'rgba(12, 12, 12, 0.98)';
            } else {
                navbar.style.backgroundColor = 'rgba(12, 12, 12, 0.95)';
            }
        });

        // Image upload functionality
        function updateSlideImage(slideNumber, input) {
            const file = input.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const slide = document.getElementById(`slide${slideNumber}`);
                    const imageUrl = e.target.result;
                    slide.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${imageUrl}')`;
                    slide.style.backgroundSize = 'cover';
                    slide.style.backgroundPosition = 'center';
                    slide.style.backgroundRepeat = 'no-repeat';
                };
                reader.readAsDataURL(file);
            }
        }

        // Initialize everything when page loads
        document.addEventListener('DOMContentLoaded', function() {
            // Add small delay to ensure elements are rendered
            setTimeout(() => {
                initializeDashboard();
                initializeStatsCounters();
            }, 100);
        });