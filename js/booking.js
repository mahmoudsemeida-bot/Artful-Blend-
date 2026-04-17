// ============ BOOKING MODAL MANAGEMENT ============
const bookingModal = {
    modal: document.getElementById('bookingModal'),
    form: document.getElementById('bookingForm'),
    
    showModal() {
        this.modal.classList.add('active');
        this.modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        // Focus on first form field
        const firstInput = this.form.querySelector('input, select, textarea');
        if (firstInput) firstInput.focus();
    },

    hideModal() {
        this.modal.classList.remove('active');
        this.modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    },

    init() {
        // Close button
        document.getElementById('modalClose').addEventListener('click', () => this.hideModal());

        // Click outside modal to close
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.hideModal();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.hideModal();
            }
        });

        // Booking buttons
        document.getElementById('heroBookBtn')?.addEventListener('click', () => this.showModal());
        document.getElementById('bookingBtnNav')?.addEventListener('click', () => this.showModal());
        document.getElementById('bookingBtnMain')?.addEventListener('click', () => this.showModal());
    }
};

// ============ BOOKING FORM SUBMISSION ============
document.addEventListener('DOMContentLoaded', () => {
    bookingModal.init();

    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Collect form data
            const formData = {
                name: document.getElementById('bookingName').value,
                email: document.getElementById('bookingEmail').value,
                phone: document.getElementById('bookingPhone').value,
                date: document.getElementById('bookingDate').value,
                time: document.getElementById('bookingTime').value,
                guests: document.getElementById('bookingGuests').value,
                location: document.getElementById('bookingLocation').value,
                requests: document.getElementById('bookingRequests').value || 'None'
            };

            // Validate form
            if (!validateBookingForm(formData)) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }

            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> Processing...';

            try {
                // Send to WhatsApp
                await sendToWhatsApp(formData);
                
                // Show success message
                showNotification('Booking sent successfully! Check your WhatsApp.', 'success');
                
                // Reset form
                form.reset();
                
                // Close modal after 2 seconds
                setTimeout(() => {
                    bookingModal.hideModal();
                }, 2000);

            } catch (error) {
                showNotification('Error sending booking. Please try again.', 'error');
                console.error('Error:', error);
            } finally {
                // Restore button
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }
});

// ============ FORM VALIDATION ============
function validateBookingForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;

    if (!data.name || data.name.trim().length < 2) return false;
    if (!emailRegex.test(data.email)) return false;
    if (!phoneRegex.test(data.phone.replace(/\D/g, ''))) return false;
    if (!data.date) return false;
    if (!data.time) return false;
    if (!data.guests) return false;
    if (!data.location) return false;

    return true;
}

// ============ SEND TO WHATSAPP ============
function sendToWhatsApp(formData) {
    return new Promise((resolve, reject) => {
        try {
            // Format the message
            const message = formatBookingMessage(formData);
            
            // WhatsApp Business Number
            const whatsappNumber = '442031498727'; // +44 20 3149 8727
            const encodedMessage = encodeURIComponent(message);
            
            // WhatsApp API URL
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            // Open WhatsApp in new window
            window.open(whatsappURL, '_blank');
            
            // Log booking to local storage (for analytics)
            logBooking(formData);
            
            resolve();
        } catch (error) {
            reject(error);
        }
    });
}

// ============ FORMAT BOOKING MESSAGE ============
function formatBookingMessage(data) {
    const currentLang = localStorage.getItem('preferredLanguage') || 'en';
    let message = '';

    if (currentLang === 'fr') {
        message = `🎉 *NOUVELLE RÉSERVATION - ARTFUL BLEND*

*Nom:* ${data.name}
*Email:* ${data.email}
*Téléphone:* ${data.phone}
*Date:* ${formatDate(data.date)}
*Heure:* ${data.time}
*Nombre de Convives:* ${data.guests}
*Emplacement:* ${data.location}
*Demandes Spéciales:* ${data.requests}

Merci! ☕`;
    } else if (currentLang === 'it') {
        message = `🎉 *NUOVA PRENOTAZIONE - ARTFUL BLEND*

*Nome:* ${data.name}
*Email:* ${data.email}
*Telefono:* ${data.phone}
*Data:* ${formatDate(data.date)}
*Ora:* ${data.time}
*Numero di Ospiti:* ${data.guests}
*Indirizzo:* ${data.location}
*Richieste Speciali:* ${data.requests}

Grazie! ☕`;
    } else {
        message = `🎉 *NEW BOOKING - ARTFUL BLEND*

*Name:* ${data.name}
*Email:* ${data.email}
*Phone:* ${data.phone}
*Date:* ${formatDate(data.date)}
*Time:* ${data.time}
*Guests:* ${data.guests}
*Location:* ${data.location}
*Special Requests:* ${data.requests}

Thank you! ☕`;
    }

    return message;
}

// ============ FORMAT DATE ============
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-GB', options);
}

// ============ LOG BOOKING ============
function logBooking(data) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push({
        ...data,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

// ============ NOTIFICATION SYSTEM ============
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#27AE60' : type === 'error' ? '#E74C3C' : '#3498DB'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Auto-remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);