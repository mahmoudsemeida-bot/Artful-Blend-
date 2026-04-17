# ☕ Artful Blend - Premium Coffee Shop Website

**A professional, responsive, multilingual website for Artful Blend Coffee Shop with booking system and WhatsApp integration.**

---

## ��� Features

✅ **Multilingual Support** - English, French, Italian  
✅ **Responsive Design** - Mobile-first approach  
✅ **Booking System** - WhatsApp integration for reservations  
✅ **Professional Code** - ES6+, semantic HTML, CSS Grid/Flexbox  
✅ **WCAG 2.1 Compliant** - Accessibility standards met  
✅ **SEO Optimized** - Meta tags, structured data  
✅ **Performance** - Fast loading, lazy loading  
✅ **PWA Ready** - Installable on devices  

---

## 📁 Project Structure

```
artful-blend/
├── index.html                 # Main page
├── css/
│   ├── style.css             # Main styles
│   └── responsive.css        # Mobile-responsive styles
├── js/
│   ├── main.js              # Core functionality
│   ├── translations.js      # Language system
│   ├── booking.js           # Booking form & WhatsApp
│   └── whatsapp.js          # WhatsApp utilities
├── assets/
│   ├── images/              # Product & location photos
│   ├── icons/               # Favicons & social icons
│   └── fonts/               # Custom fonts (optional)
├── manifest.json            # PWA config
├── README.md                # Documentation
└── .gitignore              # Git ignore file
```

---

## 💻 Installation & Setup

### Option 1: Local Development

1. **Clone the repository** (or download files)
   ```bash
   git clone <repository-url>
   cd artful-blend
   ```

2. **Open in browser**
   - Double-click `index.html` or
   - Use VS Code Live Server: Right-click → "Open with Live Server"

3. **No build process needed** - Pure HTML/CSS/JS

### Option 2: Using Python HTTP Server

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Then visit: http://localhost:8000
```

---

## 🌍 Language Management

The website uses a simple translation system. To add/modify translations:

**File:** `js/translations.js`

```javascript
const translations = {
    en: {
        "nav.home": "Home",
        "nav.menu": "Menu",
        // Add more translations here
    },
    fr: {
        "nav.home": "Accueil",
        "nav.menu": "Menu",
    },
    it: {
        "nav.home": "Home",
        "nav.menu": "Menu",
    }
};
```

Language is saved to `localStorage` for persistence.

---

## 📞 WhatsApp Integration Setup

### Current Configuration

- **WhatsApp Number:** +44 20 3149 8727
- **Two Locations Supported:**
  - Redbridge: 8 Roding Lane South, IG4 5NX
  - Shoreditch: 93 Redchurch Street, E2 7DJ

### To Update WhatsApp Number

**File:** `js/booking.js` (Line ~140)

```javascript
function sendToWhatsApp(formData) {
    // Change this number to your WhatsApp Business number
    const whatsappNumber = '442031498727'; // Without + sign
    // ...
}
```

**Format:** Country code + number without spaces or +
- ✅ Correct: `442031498727`
- ❌ Incorrect: `+44 20 3149 8727`

---

## 🎨 Customization Guide

### Colors

Edit **css/style.css** CSS Variables section:

```css
:root {
    --primary: #8B4513;         /* Main brand color */
    --secondary: #D4A574;       /* Secondary */
    --accent: #E8D5C4;          /* Accent */
    --dark: #2C1810;            /* Dark text */
    --light: #FFF8F3;           /* Light background */
}
```

### Menu Items

Edit **index.html** Featured section (around line 150):

```html
<article class="featured-card">
    <div class="card-image">☕</div>
    <h3>Lavender Honey Latte</h3>
    <p>Description here...</p>
    <span class="price">£4.50</span>
</article>
```

### Business Information

**Edit in index.html:**
- Phone numbers (Search for "+44 20")
- Addresses (Search for "Roding Lane")
- Hours (Search for "8:00 AM")
- Instagram link (Line 380)

---

## 📊 SEO Optimization

**Already Implemented:**
- ✅ Meta description & keywords
- ✅ Open Graph tags
- ✅ Responsive viewport
- ✅ Semantic HTML structure
- ✅ Fast page load
- ✅ Mobile-friendly

**To Further Improve:**

1. Add Google Analytics
2. Submit sitemap to Google Search Console
3. Create local business schema:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "name": "Artful Blend",
  "address": "8 Roding Lane South, Ilford IG4 5NX",
  "telephone": "+44 20 3149 8727",
  "url": "https://artfulblend.co.uk"
}
</script>
```

---

## 🚀 Deployment

### Option 1: **Netlify** (Recommended - Free)

1. Create account at [netlify.com](https://netlify.com)
2. Drag & drop the project folder
3. Done! Auto-deployed

### Option 2: **Vercel**

1. Create account at [vercel.com](https://vercel.com)
2. Connect your Git repository
3. Auto-deploys on push

### Option 3: **GitHub Pages**

1. Create repository on GitHub
2. Push files to `main` branch
3. Go to Settings → Pages
4. Select "Deploy from branch" → `main`

### Option 4: **Traditional Hosting**

1. Get FTP credentials from host
2. Upload all files to public_html/
3. Access via your domain

---

## 🔧 Performance Tips

### Current Performance
- ⚡ No external dependencies
- ⚡ CSS Grid/Flexbox (no framework)
- ⚡ Lazy loading ready
- ⚡ Minified HTML/CSS/JS recommended

### Image Optimization

1. Convert to WebP format
2. Use descriptive filenames
3. Add alt text to all images

```html
<img src="coffee.webp" alt="Specialty coffee at Artful Blend" loading="lazy">
```

### Caching Strategy

Add to `.htaccess` (for Apache servers):

```apache
<FilesMatch "\.(jpg|jpeg|png|gif|css|js)$">
  Header set Cache-Control "max-age=2592000, public"
</FilesMatch>
```

---

## 🔒 Security Checklist

✅ No sensitive data in code
✅ HTTPS recommended (auto on Netlify/Vercel)
✅ Input validation on forms
✅ No external analytics (optional)
✅ Privacy policy recommended

---

## 📱 Mobile Testing

Test on:
- iPhone (Safari)
- Android (Chrome)
- Tablet modes
- Slow 4G connection

Use Chrome DevTools: `F12` → Toggle device toolbar

---

## ♿ Accessibility Features

✅ WCAG 2.1 Level AA compliant
✅ Semantic HTML (`<nav>`, `<main>`, `<article>`)
✅ ARIA labels on interactive elements
✅ Keyboard navigation support
✅ Color contrast > 4.5:1
✅ Skip to main content link
✅ Form labels properly associated
✅ Screen reader friendly

---

## 🐛 Troubleshooting

### WhatsApp Link Not Working?
- Check phone number format (no +, no spaces)
- Ensure WhatsApp app is installed
- Test link directly: `https://wa.me/XXXXXXXXXXX`

### Booking Form Not Submitting?
- Check browser console for errors (F12)
- Verify all required fields filled
- Check WhatsApp number configuration

### Language Not Changing?
- Clear browser cache (Ctrl+Shift+Delete)
- Check localStorage (F12 → Application → Local Storage)
- Verify translation keys match element `data-i18n` attributes

### Mobile Menu Not Working?
- Check hamburger button is visible (mobile view)
- Verify JavaScript is enabled
- Test in mobile Chrome DevTools

---

## 📈 Future Enhancements

```
Phase 2 Features:
- Online ordering system
- Loyalty program
- Instagram feed integration
- Blog section
- Payment integration (Stripe/PayPal)
- Analytics dashboard
- Admin panel
- Email confirmations
- SMS notifications
```

---

## 📝 License

All code is provided as-is for Artful Blend Coffee Shop. 

---

## 👨‍💻 Support & Maintenance

For questions or updates:
- Check code comments
- Review translations.js for language updates
- Test on multiple browsers before deploying

---

**Built with ❤️ for Artful Blend**  
*Premium Specialty Coffee Experience in London*