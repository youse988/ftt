// ============================================================
//  i18n Localization
// ============================================================
const translations = {
    ar: {
        nav_home: "الرئيسية",
        nav_contact: "اتصل بنا",
        ticker_special: "عرض خاص",
        ticker_text: "كميات محدودة • التوصيل سريع • اطلب الآن قبل نفاد المخزون • كميات محدودة • ",
        dtf_1: "الخيار 1",
        dtf_2: "الخيار 2 (DTF)",
        color_mca: "MCA (أخضر)",
        color_mca_dtf: "MCA DTF (أخضر)",
        btn_rotate_front: "عرض الأمام",
        btn_rotate_back: "عرض الخلف",
        product_title: "تيشيرت MCA فاخر",
        order_title: "إتمام الطلب",
        label_variant: "اختر النسخة",
        label_size: "المقاس *",
        size_placeholder: "اختر المقاس",
        size_s: "S - صغير",
        size_m: "M - متوسط",
        size_l: "L - كبير",
        size_xl: "XL - كبير جدا",
        size_xxl: "XXL - كبير جدا جدا",
        label_quantity: "الكمية *",
        label_name: "الاسم الكامل *",
        name_placeholder: "ادخل الاسم الكامل",
        label_phone: "رقم الهاتف *",
        phone_placeholder: "مثال: 0555...",
        label_wilaya: "الولاية *",
        wilaya_placeholder: "اختر ولايتك",
        label_commune: "البلدية *",
        commune_placeholder: "ادخل البلدية",
        subtotal: "المجموع الفرعي",
        delivery: "التوصيل",
        total: "المجموع",
        btn_submit: "تأكيد الطلب",
        contact_title: "ابق على تواصل",
        contact_desc: "تابعنا على منصات التواصل الاجتماعي لاكتشاف جديدنا.",
        label_sizes_quantities: "الكميات حسب المقاس *",
        size_s_label: "S - صغير",
        size_m_label: "M - متوسط",
        size_l_label: "L - كبير",
        size_xl_label: "XL - كبير جدا",
        size_xxl_label: "XXL - كبير جدا جدا",
        label_delivery_method: "طريقة التوصيل *",
        delivery_home: "إلى المنزل",
        delivery_office: "إلى المكتب"
    },
    fr: {
        nav_home: "Accueil",
        nav_contact: "Contact",
        ticker_special: "Offre Spéciale",
        ticker_text: "Quantités limitées • Livraison rapide • Commandez vite • Quantités limitées • ",
        dtf_1: "Option 1",
        dtf_2: "Option 2 (DTF)",
        color_mca: "MCA (Vert)",
        color_mca_dtf: "MCA DTF (Vert)",
        btn_rotate_front: "Voir l'avant",
        btn_rotate_back: "Voir l'arrière",
        product_title: "T-shirt MCA Premium",
        order_title: "Finaliser la commande",
        label_variant: "Choisir la version",
        label_size: "Taille *",
        size_placeholder: "Sélectionnez la taille",
        size_s: "S - Petit",
        size_m: "M - Moyen",
        size_l: "L - Grand",
        size_xl: "XL - Très grand",
        size_xxl: "XXL - Très très grand",
        label_quantity: "Quantité *",
        label_name: "Nom complet *",
        name_placeholder: "Entrez le nom complet",
        label_phone: "Numéro de téléphone *",
        phone_placeholder: "Ex: 0555...",
        label_wilaya: "Wilaya *",
        wilaya_placeholder: "Choisissez votre wilaya",
        label_commune: "Commune *",
        commune_placeholder: "Entrez la commune",
        subtotal: "Sous-total",
        delivery: "Livraison",
        total: "Total",
        btn_submit: "Confirmer la commande",
        contact_title: "Restons en contact",
        contact_desc: "Suivez-nous sur les réseaux sociaux pour nos nouveautés.",
        label_sizes_quantities: "Quantités par taille *",
        size_s_label: "S - Petit",
        size_m_label: "M - Moyen",
        size_l_label: "L - Grand",
        size_xl_label: "XL - Très grand",
        size_xxl_label: "XXL - Très très grand",
        label_delivery_method: "Mode de livraison *",
        delivery_home: "À domicile",
        delivery_office: "Au bureau / Stop Desk"
    }
};

let currentLang = 'ar';

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
    
    updateRotateButtonText();
    
    const mcaOption = document.querySelector('#variant-select option[value="MCA"]');
    if (mcaOption) {
        mcaOption.textContent = currentDtfMode === 'dtf' ? translations[lang].color_mca_dtf : translations[lang].color_mca;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const langToggleBtn = document.getElementById('lang-toggle');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const newLang = currentLang === 'ar' ? 'fr' : 'ar';
            setLanguage(newLang);
            langToggleBtn.textContent = newLang === 'ar' ? 'FR' : 'AR';
            langToggleBtn.setAttribute('data-lang', newLang);
        });
    }
});

// ============================================================
//  Toast helper
// ============================================================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast toast-${type} toast-visible`;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove('toast-visible');
    }, 5000);
}

// ============================================================
//  Order form submission → Web3Forms → Gmail
// ============================================================
const orderForm = document.getElementById('order-form');
if (orderForm) {
    orderForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Collect field values
        const name    = document.getElementById('customer-name')?.value.trim()    || '';
        const phone   = document.getElementById('customer-phone')?.value.trim()   || '';
        const wilaya  = document.getElementById('wilaya-select')?.value           || '';
        const commune = document.getElementById('customer-commune')?.value.trim() || '';
        const variant = document.getElementById('variant-select')?.value          || '';
        const total   = document.getElementById('total-price')?.textContent       || '';
        const delivery= document.getElementById('delivery-price')?.textContent    || '';

        // Collect sizes and quantities
        let selectedSizes = [];
        let totalQuantity = 0;
        document.querySelectorAll('.size-qty').forEach(input => {
            const qty = parseInt(input.value) || 0;
            if (qty > 0) {
                selectedSizes.push(`${input.getAttribute('data-size')}: ${qty}`);
                totalQuantity += qty;
            }
        });

        const sizeSummary = selectedSizes.join(', ');

        // Basic validation
        if (!name || !phone || !wilaya || !commune || totalQuantity === 0) {
            const errorMsg = totalQuantity === 0 
                ? (currentLang === 'ar' ? '⚠️ يرجى اختيار مقاس واحد على الأقل' : '⚠️ Veuillez choisir au moins une taille')
                : (currentLang === 'ar' ? '⚠️ يرجى ملء جميع الحقول المطلوبة' : '⚠️ Veuillez remplir tous les champs requis');
            showToast(errorMsg, 'error');
            return;
        }

        // Phone number strictly 10 digits check
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            showToast(currentLang === 'ar' ? '⚠️ يرجى إدخال رقم هاتف صحيح متكون من 10 أرقام' : '⚠️ Veuillez entrer un numéro valide de 10 chiffres', 'error');
            return;
        }

        const submitBtn = document.getElementById('submit-order-btn');
        submitBtn.disabled = true;
        const sendingText = currentLang === 'ar' ? 'جاري الإرسال...' : 'Envoi en cours...';
        submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${sendingText}`;

        const payload = {
            access_key:      '1b7e3c08-ae0c-4a2d-bae8-5ebe5f105c23',
            subject:         '🛒 Nouvelle commande - Football Shop',
            from_name:       'Football Shop MCA',
            // Order details included in the email body
            Nom:             name,
            Téléphone:       phone,
            Wilaya:          wilaya,
            Commune:         commune,
            Mode_Livraison:  document.querySelector('input[name="delivery_method"]:checked')?.value === 'office' ? 'Au bureau / Stop Desk' : 'À domicile',
            Produit:         variant + (document.querySelector('input[name="dtf"]:checked')?.value === 'dtf' ? ' (Option 2 - DTF)' : ' (Option 1 - العادي)'),
            Tailles:         sizeSummary,
            Total_Quantité:  totalQuantity,
            Total:           total,
            Livraison:       delivery,
            Date:            new Date().toLocaleString('fr-DZ'),
        };

        try {
            const res  = await fetch('https://api.web3forms.com/submit', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body:    JSON.stringify(payload),
            });
            const data = await res.json();

            if (data.success) {
                showToast(currentLang === 'ar' ? '✅ تم إرسال طلبك بنجاح! سنتواصل معك قريباً.' : '✅ Commande envoyée avec succès! Nous vous contacterons bientôt.', 'success');
                orderForm.reset();
                document.querySelectorAll('.size-qty').forEach(input => input.value = 0);
                currentDtfMode = 'normal';
                updatePrices();
            } else {
                throw new Error(data.message || 'Unknown error');
            }
        } catch (err) {
            console.error('Web3Forms error:', err);
            showToast(currentLang === 'ar' ? '❌ فشل الإرسال. يرجى المحاولة مرة أخرى.' : '❌ Échec de l\'envoi. Veuillez réessayer.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fas fa-lock"></i> <span data-i18n="btn_submit">${translations[currentLang].btn_submit}</span>`;
        }
    });
}

// ============================================================

// NOEST Official Delivery Prices (depart Alger)
const deliveryPrices = {
    "16": { home: 500, office: 300 }, // Alger
    "35": { home: 600, office: 400 }, // Boumerdes
    "09": { home: 600, office: 400 }, // Blida
    "42": { home: 600, office: 400 }, // Tipaza
    "15": { home: 700, office: 450 }, // Tizi Ouzou
    "10": { home: 700, office: 450 }, // Bouira
    "26": { home: 700, office: 450 }, // Medea
    "06": { home: 800, office: 500 }, // Bejaia
    "34": { home: 800, office: 500 }, // Bordj Bou Arreridj
    "44": { home: 800, office: 500 }, // Ain Defla
    "46": { home: 800, office: 500 }, // Ain Temouchent
    "23": { home: 800, office: 500 }, // Annaba
    "05": { home: 800, office: 500 }, // Batna
    "02": { home: 800, office: 500 }, // Chlef
    "25": { home: 800, office: 500 }, // Constantine
    "29": { home: 800, office: 500 }, // Mascara
    "43": { home: 800, office: 500 }, // Mila
    "27": { home: 800, office: 500 }, // Mostaganem
    "28": { home: 800, office: 500 }, // M'Sila
    "31": { home: 800, office: 500 }, // Oran
    "04": { home: 800, office: 500 }, // Oum El Bouaghi
    "48": { home: 800, office: 500 }, // Relizane
    "38": { home: 800, office: 500 }, // Tissemsilt
    "13": { home: 800, office: 500 }, // Tlemcen
    "19": { home: 800, office: 500 }, // Setif
    "22": { home: 800, office: 500 }, // Sidi Bel Abbes
    "21": { home: 800, office: 500 }, // Skikda
    "18": { home: 800, office: 500 }, // Jijel
    "36": { home: 900, office: 600 }, // El Tarf
    "24": { home: 900, office: 600 }, // Guelma
    "40": { home: 900, office: 600 }, // Khenchela
    "20": { home: 900, office: 600 }, // Saida
    "41": { home: 900, office: 600 }, // Souk Ahras
    "12": { home: 900, office: 600 }, // Tebessa
    "14": { home: 900, office: 600 }, // Tiaret
    "51": { home: 1000, office: 600 }, // Ouled Djellal
    "17": { home: 1000, office: 600 }, // Djelfa
    "03": { home: 1000, office: 600 }, // Laghouat
    "07": { home: 1000, office: 600 }, // Biskra
    "47": { home: 1100, office: 700 }, // Ghardaia
    "39": { home: 1100, office: 700 }, // El Oued
    "57": { home: 1100, office: 700 }, // El M'Ghair
    "30": { home: 1100, office: 700 }, // Ouargla
    "55": { home: 1100, office: 700 }, // Touggourt
    "58": { home: 1100, office: 800 }, // El Menia
    "32": { home: 1200, office: 800 }, // El Bayadh
    "45": { home: 1200, office: 800 }, // Naama
    "08": { home: 1200, office: 800 }, // Bechar
    "52": { home: 1200, office: 800 }, // Beni Abbes
    "01": { home: 1500, office: 1000 }, // Adrar
    "49": { home: 1500, office: 1000 }, // Timimoun
    "37": { home: 1700, office: 1000 }, // Tindouf
    "53": { home: 1800, office: 1200 }, // In Salah
    "33": { home: 1900, office: 1500 }, // Illizi
    "11": { home: 2000, office: 1500 } // Tamanrasset
};

let currentSide = 'front';
let currentDtfMode = 'normal'; // 'normal' or 'dtf'
let currentBasePrice = 3000;
let currentDeliveryPrice = 0;

function updatePrices() {
    currentBasePrice = 3000;
    
    let totalQuantity = 0;
    document.querySelectorAll('.size-qty').forEach(input => {
        totalQuantity += parseInt(input.value) || 0;
    });
    
    // Ensure quantity is at least 1 for price display if nothing selected yet? 
    // Actually, subtotal should be 0 if nothing selected.
    const displayQty = totalQuantity > 0 ? totalQuantity : 1; 
    
    const productPriceDisplay = document.querySelector('.product-info-text .price');
    if (productPriceDisplay) productPriceDisplay.textContent = currentBasePrice + '.00 DZD';
    
    const subtotal = currentBasePrice * totalQuantity;
    const subtotalEl = document.getElementById('subtotal-price');
    if (subtotalEl) subtotalEl.textContent = subtotal + '.00 DZD';

    const wilayaSelect = document.getElementById('wilaya-select');
    const deliveryMethod = document.querySelector('input[name="delivery_method"]:checked')?.value || 'home';
    const deliveryPriceSpan = document.getElementById('delivery-price');
    const totalPriceSpan = document.getElementById('total-price');

    if (wilayaSelect && wilayaSelect.value !== '') {
        const code = wilayaSelect.value.substring(0, 2);
        const prices = deliveryPrices[code] || { home: 600, office: 400 };
        currentDeliveryPrice = prices[deliveryMethod];
        if (deliveryPriceSpan) deliveryPriceSpan.textContent = currentDeliveryPrice + '.00 DZD';
    } else {
        currentDeliveryPrice = 0;
        if (deliveryPriceSpan) deliveryPriceSpan.textContent = '---';
    }

    if (totalPriceSpan) {
        totalPriceSpan.textContent = (subtotal + currentDeliveryPrice) + '.00 DZD';
    }
}

const wilayas = [
    "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
    "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
    "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
    "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
    "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
    "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
    "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdès",
    "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
    "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
    "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
    "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt",
    "56 - Djanet", "57 - El M'Ghair", "58 - El Menia"
];

// Initialize Wilayas
const wilayaSelect = document.getElementById('wilaya-select');
if (wilayaSelect) {
    wilayas.forEach(wilaya => {
        const option = document.createElement('option');
        option.value = wilaya;
        option.textContent = wilaya;
        wilayaSelect.appendChild(option);
    });

    wilayaSelect.addEventListener('change', updatePrices);
}

// Handle Delivery Method Selection
document.querySelectorAll('input[name="delivery_method"]').forEach(input => {
    input.addEventListener('change', updatePrices);
});

// Handle Size Quantity Buttons
document.querySelectorAll('.qty-controls').forEach(control => {
    const minusBtn = control.querySelector('.minus');
    const plusBtn = control.querySelector('.plus');
    const input = control.querySelector('.size-qty');

    minusBtn.addEventListener('click', () => {
        let val = parseInt(input.value) || 0;
        if (val > 0) {
            input.value = val - 1;
            updatePrices();
        }
    });

    plusBtn.addEventListener('click', () => {
        let val = parseInt(input.value) || 0;
        if (val < 20) {
            input.value = val + 1;
            updatePrices();
        }
    });
});

// Hamburger Menu Logic
const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');
const menuIcon = mobileMenuBtn ? mobileMenuBtn.querySelector('i') : null;

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        if (navMenu.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });
}

// Navigation Logic (SPA)
const linkAccueil = document.getElementById('link-accueil');
const linkContact = document.getElementById('link-contact');
const sectionAccueil = document.getElementById('accueil-section');
const sectionContact = document.getElementById('contact-section');

function switchTab(activeLink, inactiveLink, activeSection, inactiveSection) {
    activeLink.classList.add('active');
    inactiveLink.classList.remove('active');
    
    // Fast fade out and in
    inactiveSection.classList.remove('active-section');
    inactiveSection.classList.add('hidden-section');
    
    activeSection.classList.add('active-section');
    activeSection.classList.remove('hidden-section');
}

linkAccueil.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(linkAccueil, linkContact, sectionAccueil, sectionContact);
});

linkContact.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab(linkContact, linkAccueil, sectionContact, sectionAccueil);
});

// Theme Switching Logic
const body = document.getElementById('app-body');
const mainProductImage = document.getElementById('main-product-image');
const thumbBtns = document.querySelectorAll('.thumb-btn');
const productTitle = document.getElementById('product-title');
const variantSelect = document.getElementById('variant-select');
const rotateViewBtn = document.getElementById('rotate-view-btn');

const dtfInputs = document.querySelectorAll('input[name="dtf"]');

function getActiveThumbBtn() {
    return document.querySelector('.thumb-btn.active');
}

function getCurrentImageForSide(btn, side) {
    if (!btn) return mainProductImage.src;
    let frontImg, backImg;
    if (currentDtfMode === 'dtf') {
        frontImg = btn.getAttribute('data-front-dtf');
        backImg = btn.getAttribute('data-back-dtf');
    } else {
        frontImg = btn.getAttribute('data-front-img');
        backImg = btn.getAttribute('data-back-img');
    }
    return side === 'back' ? (backImg || frontImg) : frontImg;
}

function updateRotateButtonText() {
    if (!rotateViewBtn) return;
    const textKey = currentSide === 'front' ? 'btn_rotate_back' : 'btn_rotate_front';
    const translatedText = translations[currentLang] ? translations[currentLang][textKey] : (currentSide === 'front' ? 'عرض الخلف' : 'عرض الأمام');
    rotateViewBtn.innerHTML = `<i class="fas fa-rotate"></i> <span data-i18n="${textKey}">${translatedText}</span>`;
}

function applyImageWithFlip(targetSrc, fallbackSrc) {
    if (!targetSrc) return;
    mainProductImage.classList.remove('rotating');
    void mainProductImage.offsetWidth;
    mainProductImage.classList.add('rotating');

    const handleError = () => {
        mainProductImage.src = fallbackSrc || targetSrc;
        mainProductImage.removeEventListener('error', handleError);
    };

    mainProductImage.addEventListener('error', handleError);
    mainProductImage.src = targetSrc;

    setTimeout(() => {
        mainProductImage.classList.remove('rotating');
        mainProductImage.removeEventListener('error', handleError);
    }, 600);
}

thumbBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        thumbBtns.forEach(b => b.classList.remove('active'));
        // Add to clicked
        btn.classList.add('active');

        // Extract data
        const theme = btn.getAttribute('data-theme');
        const frontImgNormal = btn.getAttribute('data-front-img');
        
        // Apply theme to body
        body.className = `theme-${theme}`;
        body.setAttribute('data-side', currentSide);
        const targetImg = getCurrentImageForSide(btn, currentSide);
        applyImageWithFlip(targetImg, frontImgNormal);

        // Update Text
        if (theme === 'mca') {
            productTitle.textContent = translations[currentLang].product_title;
            variantSelect.value = 'MCA';
        }
    });
});

dtfInputs.forEach(input => {
    input.addEventListener('change', (e) => {
        currentDtfMode = e.target.value;
        const activeBtn = getActiveThumbBtn();
        if (activeBtn) {
            const targetImg = getCurrentImageForSide(activeBtn, currentSide);
            const frontImgNormal = activeBtn.getAttribute('data-front-img');
            applyImageWithFlip(targetImg, frontImgNormal);
        }
        
        // Update the select options text based on DTF mode
        const mcaOption = document.querySelector('#variant-select option[value="MCA"]');
        
        if (currentDtfMode === 'dtf') {
            if (mcaOption) mcaOption.textContent = translations[currentLang].color_mca_dtf;
        } else {
            if (mcaOption) mcaOption.textContent = translations[currentLang].color_mca;
        }
        updatePrices();
    });
});

if (rotateViewBtn) {
    rotateViewBtn.addEventListener('click', () => {
        currentSide = currentSide === 'front' ? 'back' : 'front';
        body.setAttribute('data-side', currentSide);
        const activeBtn = getActiveThumbBtn();
        const frontImgNormal = activeBtn ? activeBtn.getAttribute('data-front-img') : null;
        const targetImg = getCurrentImageForSide(activeBtn, currentSide);
        applyImageWithFlip(targetImg, frontImgNormal);
        updateRotateButtonText();
    });
}

updateRotateButtonText();

// Setup transition on image for smooth swapping
mainProductImage.style.transition = "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
body.setAttribute('data-side', currentSide);
updatePrices();
