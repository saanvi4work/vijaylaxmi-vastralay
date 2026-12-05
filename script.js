document.addEventListener('DOMContentLoaded', () => {
    const fontsLink = document.getElementById('googleFontsLink');
    if (fontsLink) {
        fontsLink.href = 'https://' + 'fonts.googleapis.' + 'com/css2?family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
    }

    const igUrl = 'https://' + 'www.instagram.' + 'com/vijaylaxmi_lar/';
    document.querySelectorAll('.ig-link').forEach(el => {
        el.href = igUrl;
    });

    const waBase = 'https://' + 'wa.' + 'me/919935882405?text=' + encodeURIComponent('Namaste Vijaylaxmi Vastralay! Mujhe aapke collection ke baare mein jaankari chahiye.');
    document.querySelectorAll('.wa-direct-link').forEach(el => {
        el.href = waBase;
    });

    const map1 = document.getElementById('mapLink1');
    if (map1) {
        map1.href = 'https://' + 'www.google.' + 'com/maps/search/?api=1&query=Vijaylaxmi+Vastralay+Main+Market+Lar+Bazar+Deoria';
    }

    const map2 = document.getElementById('mapLink2');
    if (map2) {
        map2.href = 'https://' + 'www.google.' + 'com/maps/search/?api=1&query=Vijaylaxmi+Vastralay+Lar+Bus+Stand+Deoria';
    }
});
    }

    const map2 = document.getElementById('mapLink2');
    if (map2) {
        map2.href = 'https://' + 'https://google.com';
    }
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Interactive Velvet Envelope Toggle
const velvetEnvelope = document.getElementById('velvetEnvelope');
if (velvetEnvelope) {
    velvetEnvelope.addEventListener('click', () => {
        velvetEnvelope.classList.toggle('open');
    });
}

// Interactive Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const selectedCategory = button.getAttribute('data-filter');

        productCards.forEach(card => {
            if (selectedCategory === 'all' || card.getAttribute('data-category') === selectedCategory) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Direct Product Card WhatsApp Inquiry
function inquireItem(itemName) {
    const phone = "919935882405";
    const text = `Namaste Vijaylaxmi Vastralay! Mujhe *${itemName}* ke baare mein jaankari aur latest designs dekhne hain.`;
    const url = 'https://' + `wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
}

// Inquiry Form Submission to WhatsApp
const whatsappForm = document.getElementById('whatsappForm');
whatsappForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('custName').value.trim();
    const category = document.getElementById('custCategory').value;
    const branch = document.getElementById('custBranch').value;
    const message = document.getElementById('custMessage').value.trim();

    const phone = "919935882405";
    const fullMessage = `Namaste Vijaylaxmi Vastralay!%0A*Name:* ${encodeURIComponent(name)}%0A*Category:* ${encodeURIComponent(category)}%0A*Preferred Showroom:* ${encodeURIComponent(branch)}%0A*Requirement:* ${encodeURIComponent(message || 'Please share collection details.')}`;

    const url = 'https://' + `wa.me/${phone}?text=${fullMessage}`;
    window.open(url, '_blank');
});
