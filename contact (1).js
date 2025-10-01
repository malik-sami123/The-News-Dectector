  // Contact form handling
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const subject = document.getElementById('subject').value;
            const priority = document.getElementById('priority').value;
            
            // Determine response time based on subject and priority
            let responseTime = "within 24 hours";
            let responseIcon = "fas fa-clock";
            let responseColor = "var(--primary-red)";
            
            if (subject === 'report' || priority === 'critical') {
                responseTime = "within 15 minutes";
                responseIcon = "fas fa-bolt";
                responseColor = "#ff6b35";
            } else if (priority === 'high') {
                responseTime = "within 2 hours";
                responseIcon = "fas fa-tachometer-alt";
                responseColor = "#ffc107";
            } else if (subject === 'support') {
                responseTime = "within 4 hours";
            }
            
            // Update modal with response time info
            document.getElementById('responseTimeInfo').innerHTML = `
                <i class="${responseIcon}" style="color: ${responseColor}; margin-right: 10px;"></i>
                <strong>Expected Response Time: ${responseTime}</strong>
            `;
            
            // Simulate form submission
            setTimeout(() => {
                // Reset form
                this.reset();
                
                // Show success modal
                const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                successModal.show();
            }, 500);
        });

        // Report form handling
        document.getElementById('reportForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate urgent report submission
            setTimeout(() => {
                // Reset form
                this.reset();
                
                // Close report modal
                const reportModal = bootstrap.Modal.getInstance(document.getElementById('reportModal'));
                reportModal.hide();
                
                // Update success modal for urgent report
                document.getElementById('responseTimeInfo').innerHTML = `
                    <i class="fas fa-bolt" style="color: #ff6b35; margin-right: 10px;"></i>
                    <strong>URGENT: Our AI is analyzing this content now. Response within 15 minutes.</strong>
                `;
                
                // Show success modal
                setTimeout(() => {
                    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
                    successModal.show();
                }, 300);
            }, 500);
        });

        // Modal functions
        function openReportForm() {
            const reportModal = new bootstrap.Modal(document.getElementById('reportModal'));
            reportModal.show();
        }

        function openPartnershipForm() {
            document.getElementById('subject').value = 'partnership';
            document.getElementById('priority').value = 'high';
            document.getElementById('message').value = 'I am interested in discussing partnership opportunities and API integration. Please contact me to schedule a meeting.';
            document.getElementById('contactForm').scrollIntoView({ behavior: 'smooth' });
        }

        function openSupportForm() {
            document.getElementById('subject').value = 'support';
            document.getElementById('priority').value = 'normal';
            document.getElementById('contactForm').scrollIntoView({ behavior: 'smooth' });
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

        // Form validation enhancements
        document.addEventListener('DOMContentLoaded', function() {
            // Add real-time validation feedback
            const inputs = document.querySelectorAll('.form-control');
            inputs.forEach(input => {
                input.addEventListener('blur', function() {
                    if (this.checkValidity()) {
                        this.style.borderColor = '#28a745';
                    } else {
                        this.style.borderColor = '#dc3545';
                    }
                });
                
                input.addEventListener('input', function() {
                    this.style.borderColor = '#444';
                });
            });
        });