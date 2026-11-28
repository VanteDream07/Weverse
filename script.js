'use strict';


const PRODUCTS = [
    {
        id: 'black-swan',
        name: 'Black Swan (Coachella ver)',
        shortName: 'Black Swan\n(Coachella ver)',
        price: 110.34,
        oldPrice: 145.00,
        onSale: true,
        rating: 4.9,
        categories: ['Albums', 'Limited Editions', 'Live', 'Sale', 'SD23'],
        image: 'Image/Black-Swan.png',
        gallery: ['Image/Black-Swan.png'],
        code: '260701958',
        barcode: '8426017070991',
        featuredArtist: 'SATURDAY',
        genre: 'K-Pop · Orchestral Pop',
        mood: 'Dramatic · Iconic',
        tag: 'COACHELLA LTD',
        description: 'Recorded live under the desert stars, Black Swan (Coachella ver) captures SATURDAY’s historic festival stage with a collector’s photobook, holographic lyric cards, and exclusive backstage polaroids.'
    },
    {
        id: 'poison-love',
        name: 'Poison Love (CD)',
        shortName: 'Poison Love (CD)',
        price: 40.20,
        oldPrice: 49.00,
        onSale: true,
        rating: 4.8,
        categories: ['CD', 'Albums', 'SD23', 'Sale'],
        image: 'Image/Posion-Love.png',
        gallery: ['Image/Posion-Love.png'],
        code: '307538244',
        barcode: '8426017070118',
        featuredArtist: 'SATURDAY',
        genre: 'K-Pop · Synth Rock',
        mood: 'Intense · Passionate',
        tag: 'HIT SINGLE',
        description: 'One of SATURDAY’s breakthrough hit singles! Includes the Full Big Ver. CD, 84-page crimson photozine, random member photocard (1 of 7), and folded concert poster.'
    },
    {
        id: 'no-1',
        name: 'No.1 (Vinyl, Random)',
        shortName: 'No.1 (Vinyl, Random)',
        price: 56.94,
        oldPrice: null,
        onSale: false,
        rating: 4.7,
        categories: ["Vinyl's", 'Albums', 'Limited Editions'],
        image: 'Image/No.1.png',
        gallery: ['Image/No.1.png'],
        code: '256948239',
        barcode: '8426017070224',
        featuredArtist: 'SATURDAY',
        genre: 'K-Pop · Dance Pop',
        mood: 'Triumphant · Bold',
        tag: 'VINYL LP',
        description: '180g heavyweight audiophile pressing in random Metallic Gold or Deep Purple marble vinyl. Comes with embossed crown sleeve and handwritten member thank-you insert.'
    },
    {
        id: 'who-u-want',
        name: 'Who do you want? (Feat Kass Moon)',
        shortName: 'Who do you want?\n(Feat. Kass Moon)',
        price: 78.68,
        oldPrice: 92.00,
        onSale: true,
        rating: 4.7,
        categories: ['Albums', 'CD', 'Gift Sets', 'New Arrivals', 'Sale'],
        image: 'Image/Who-u-want.png',
        gallery: ['Image/Who-u-want.png', 'Image/Who u Want 1.jpg', 'Image/Who u Want 2.jpg', 'Image/Who u Want 3.jpg'],
        code: '41066137',
        barcode: '8426017070461',
        featuredArtist: 'Kass Moon',
        genre: 'K-Pop · Pop',
        mood: 'Emotional · Romantic',
        tag: 'COLLABORATION',
        description: 'Who do you want? (Feat. Kass Moon) is the new album by SATURDAY, exploring desire, attraction, and the search for someone who truly holds a special place in your heart. The album combines bright pop sounds, emotional vocal performances, and atmospheric tracks. Each song reveals a different side of the story — from playful flirting and confidence to doubt, longing, and the desire to be understood.'
    },
    {
        id: 'easy',
        name: 'Easy (feat R.Montez)',
        shortName: 'Easy (Feat. R.Montez)',
        price: 48.40,
        oldPrice: null,
        onSale: false,
        rating: 4.8,
        categories: ['CD', 'Small version', 'New Arrivals'],
        image: 'Image/Easy.png',
        gallery: ['Image/Easy.png'],
        code: '41066882',
        barcode: '8426017070553',
        featuredArtist: 'R. Montez',
        genre: 'K-Pop · R&B Soul',
        mood: 'Dreamy · Intimate',
        tag: 'UNIT RELEASE',
        description: 'Featuring Ruben Montez’s soaring vocals alongside Park Jiyong. Includes acoustic bonus version, miniature CD keyring, and dual unit photocards.'
    },
    {
        id: 'partner',
        name: 'Partner (Per-Sell)',
        shortName: 'Partner (Per-Sell)',
        price: 27.32,
        oldPrice: 34.00,
        onSale: true,
        rating: 4.6,
        categories: ['Small version', 'Merch', 'New Arrivals', 'Sale'],
        image: 'Image/Partner.png',
        gallery: ['Image/Partner.png'],
        code: '41069004',
        barcode: '8426017070775',
        featuredArtist: 'SATURDAY',
        genre: 'K-Pop · Pop',
        mood: 'Hopeful · Connected',
        tag: 'PRE-SELL',
        description: 'Pre-sell special mini edition dedicated to Satellites. Features infinity-loop lenticular cover, QR digital album access, and pre-order holographic sticker pack.'
    },
    {
        id: 'sd-lightstick',
        name: 'SATURDAY Official Lightstick (Satellites Ver.)',
        shortName: 'SD Official Lightstick',
        price: 64.00,
        oldPrice: null,
        onSale: false,
        rating: 5.0,
        categories: ['Lightstick', 'Merch', 'SD SOWOOZOO', 'Therapy Tour', 'Autumn Merch'],
        image: 'Image/hero.png',
        gallery: ['Image/hero.png'],
        code: '77012023',
        barcode: '8426017077777',
        featuredArtist: 'SATURDAY',
        genre: 'Official Concert Gear',
        mood: 'Electric · Luminous',
        tag: 'OFFICIAL GEAR',
        description: 'Synchronizes via Bluetooth at SATURDAY concerts! Features 7 member representative light modes, purple starlight dome, wrist strap, and collector box.'
    },
    {
        id: 'therapy-set',
        name: 'Therapy Tour & Sowoozoo Gift Set',
        shortName: 'Therapy Tour Gift Set',
        price: 89.50,
        oldPrice: 112.00,
        onSale: true,
        rating: 4.9,
        categories: ['Gift Sets', 'Therapy Tour', 'SD SOWOOZOO', 'Autumn Merch', 'Sale', 'Merch'],
        image: 'Image/SD2.jpg',
        gallery: ['Image/SD2.jpg'],
        code: '77019901',
        barcode: '8426017078880',
        featuredArtist: 'SATURDAY',
        genre: 'Tour Merch Bundle',
        mood: 'Cozy · Collectible',
        tag: 'BUNDLE',
        description: 'Everything from the Therapy Tour & Autumn Merch line: tour lanyard, enamel Satellites pin set, photo postcard book, and Global Membership welcome voucher.'
    },
    {
        id: 'membership-global',
        name: 'SATURDAY Official Membership (Global / JP / US)',
        shortName: 'Satellites Membership',
        price: 25.00,
        oldPrice: null,
        onSale: false,
        rating: 4.9,
        categories: ['Membership JP', 'Membership US', 'Membership Global', 'Home'],
        image: 'Image/SD.jpg',
        gallery: ['Image/SD.jpg'],
        code: '88032023',
        barcode: '8426017079009',
        featuredArtist: 'SATURDAY',
        genre: 'Fanclub Pass',
        mood: 'Exclusive · VIP',
        tag: 'MEMBERSHIP',
        description: 'Official Satellites Fanclub Membership valid across Global, JP, and US Weverse Shops. Unlocks ticket pre-sales, exclusive LIVE streams, and member-only merch drops.'
    }
];

const MEMBERS = [
    {
        id: 'jiyong',
        name: 'Park Jiyong',
        role: 'LEADER · MAIN VOCALIST · VISUAL',
        photo: 'Image/Jiyoung.jpg',
        signature: 'Image/signatures/jiyong.png',
        bday: '03.01.2001 (25 y.o)',
        birthplace: 'England, London',
        nationality: 'Mixed race',
        height: '180 cm',
        mbti: 'ENTP',
        debut: '2023',
        group: 'SATURDAY (7 members)',
        company: 'GDH AGENCY (HUBE ENTERTAINMENT)',
        skills: 'High vocal range, charisma, flexibility, ability to captivate an audience, improvisation, acting',
        knownFor: 'First hit song "Fantastic Baby," "Poison Love," and collaborations with Cassie Moon (Who U Want, Burn It Up, My Air, Beverly)',
        colorName: 'Black',
        accentHex: '#9d4edd',
        character: 'Charisma, can be very sharp-tongued, serious when the task demands, rarely establishes close relationships with people, despite having many in his circle.',
        strengths: 'Able to command an audience and their attention, has a positive influence on the masses, charismatic, organized, and dedicated to his work.',
        temperament: 'Choleric',
        funFact: 'Also a terrible perfectionist, afraid of his own nightmares, and afraid of silence.',
        quote: '"If you ever feel like giving up, if it seems like things can\'t get any worse, remember my story. Believe me, I know what it\'s like to go through the toughest times. And if I can keep going, then so can you."',
        frenchOpener: "Bonjour, Satellites.",
        greetingText: "Bonjour, Satellites. I am Park Jiyong, leader of SATURDAY. Welcome to our official home. Let's shine together, forever.",
        voiceConfig: { pitch: 0.95, rate: 0.93, volume: 0.98, lang: 'en-GB', preferredNames: ['Ryan', 'Thomas', 'Daniel', 'George', 'Oliver', 'Google UK English Male'], voiceIndex: 0 }
    },
    {
        id: 'john',
        name: 'JOHN BURNS',
        role: 'LEAD RAPPER',
        photo: 'Image/John.jpg',
        signature: 'Image/signatures/john.png',
        bday: '12.12.2002 (24 y.o)',
        birthplace: 'Korea, Incheon',
        nationality: 'Korean',
        height: '180 cm',
        mbti: 'ESTP',
        debut: '2023',
        group: 'SATURDAY (7 members)',
        company: 'GDH AGENCY (HUBE ENTERTAINMENT)',
        skills: 'He raps well, uses his charisma to try to capture the public\'s attention, and is always collected.',
        knownFor: 'First hit song "Fantastic Baby," "Poison Love"',
        colorName: 'Dark Scarlet',
        accentHex: '#b91c1c',
        character: 'Charismatic, stubborn, slightly hot-tempered. Also straightforward.',
        strengths: 'Charisma can capture attention in posts, just as Jiyong does.',
        temperament: 'Choleric',
        funFact: 'He has a driver\'s license, but he doesn\'t like to drive; he prefers to be a passenger.',
        quote: '"Don’t try to change me. Try to understand me instead. Though I should warn you—that’s not always easy."',
        greetingText: "Yo, what's up everybody! I'm John Burns, lead rapper of SATURDAY. Keep your head high, feel the beat, and never change who you are!",
        voiceConfig: { pitch: 0.80, rate: 1.02, volume: 1.0, lang: 'en-US', preferredNames: ['Davis', 'Tony', 'Andrew', 'David', 'Guy', 'Mark', 'Google US English'], voiceIndex: 1 }
    },
    {
        id: 'richi',
        name: 'RICHARD HILSON',
        role: 'LEAD DANCER',
        photo: 'Image/Richi.jpg',
        signature: 'Image/signatures/richi.png',
        bday: '29.10.2002 (24 y.o)',
        birthplace: 'Korea, Goyang',
        nationality: 'Korean',
        height: '175 cm',
        mbti: 'INTJ',
        debut: '2023',
        group: 'SATURDAY (7 members)',
        company: 'GDH AGENCY (HUBE ENTERTAINMENT)',
        skills: 'He is very fluid in his movements, loves to improvise, and—just like the other participants—sings well.',
        knownFor: 'First hit song "Fantastic Baby," "Poison Love"',
        colorName: 'Metallic',
        accentHex: '#94a3b8',
        character: 'Calm, dreamy, and quiet; has a couple of close friends.',
        strengths: 'An improviser who is organized and dedicated to his work.',
        temperament: 'Melancholic',
        funFact: 'He loves watching sunsets and collecting little moments that most people don\'t even notice.',
        quote: '“I believe every person has their own little world inside. Mine is filled with music, dreams, and stories that I one day want to tell through dance.”',
        greetingText: "Hello there... I'm Richard Hilson, lead dancer. Welcome to our universe of movement and rhythm. I hope every step speaks to your heart.",
        voiceConfig: { pitch: 0.92, rate: 0.84, volume: 0.95, lang: 'en-AU', preferredNames: ['William', 'Russell', 'Daniel', 'Oliver', 'Ryan'], voiceIndex: 2 }
    },
    {
        id: 'angel',
        name: 'ANGEL DUST',
        role: 'MAIN RAPPER',
        photo: 'Image/Angel.jpg',
        signature: 'Image/signatures/angel.png',
        bday: '13.04.2002 (24 y.o)',
        birthplace: 'Korea, Ulsan',
        nationality: 'Korean',
        height: '180 cm',
        mbti: 'ESTP',
        debut: '2023',
        group: 'SATURDAY (7 members)',
        company: 'GDH AGENCY (HUBE ENTERTAINMENT)',
        skills: 'He’s the best rapper in the group, and fans love him for his personality.',
        knownFor: 'First hit song "Fantastic Baby," "Poison Love"',
        colorName: 'Lemon Yellow',
        accentHex: '#eab308',
        character: 'Energetic, friendly, sociable — a "golden retriever" personality.',
        strengths: 'Like Yobin, he’s able to connect with anyone and offer support whenever it’s needed.',
        temperament: 'Sanguine',
        funFact: 'He can strike up a friendship with almost anyone within the first five minutes of meeting them.',
        quote: '"I don’t know the secret to happiness, but I do know one thing for sure: it must be shared. The more smiles we give to one another, the brighter our world becomes."',
        greetingText: "Hey everyone! Angel Dust is here! I am so excited to see you today! Put on a big smile, and let's make this unforgettable!",
        voiceConfig: { pitch: 1.14, rate: 1.11, volume: 1.0, lang: 'en-US', preferredNames: ['Steffan', 'Eric', 'Jason', 'Matthew', 'Christopher', 'Google US English'], voiceIndex: 3 }
    },
    {
        id: 'yobin',
        name: 'MIN YOBIN',
        role: 'MAKNAE · SUB VOCALIST',
        photo: 'Image/Yobin.jpg',
        signature: 'Image/signatures/yobin.png',
        bday: '04.07.2003 (23 y.o)',
        birthplace: 'Korea, Yeongju',
        nationality: 'Korean',
        height: '172 cm',
        mbti: 'ENFP',
        debut: '2023',
        group: 'SATURDAY (7 members)',
        company: 'GDH AGENCY (HUBE ENTERTAINMENT)',
        skills: 'Soft, soothing vocal tone as sub-vocalist. Fans love his warm smile and natural stage charm.',
        knownFor: 'First hit song "Fantastic Baby," "Poison Love"',
        colorName: 'Indigo',
        accentHex: '#4f46e5',
        character: 'Easygoing, sociable; enjoys conversation and attention.',
        strengths: 'Can connect with anyone and provide moral support.',
        temperament: 'Phlegmatic / Melancholic',
        funFact: 'The final and youngest member to join SATURDAY. His arrival eventually led to a rift within the group, which, fortunately, was resolved.',
        quote: '"I believe that even an ordinary conversation can be the beginning of something beautiful. The main thing is not to be afraid to take the first step."',
        greetingText: "Hi Satellites! I'm Min Yobin, the youngest member of SATURDAY! Thank you so much for loving our songs and cheering us on every day!",
        voiceConfig: { pitch: 1.10, rate: 1.12, volume: 0.88, lang: 'en-US', preferredNames: ['Christopher', 'Brandon', 'Eric', 'Sam', 'Steffan', 'Google US English'], voiceIndex: 4 }
    },
    {
        id: 'zak',
        name: 'ZAK KNIGHT',
        role: 'MAIN DANCER · SUB RAPPER',
        photo: 'Image/Zak.jpg',
        signature: 'Image/signatures/zak.png',
        bday: '23.09.2002 (24 y.o)',
        birthplace: 'Korea, Busan',
        nationality: 'Korean',
        height: '175 cm',
        mbti: 'ISTP',
        debut: '2023',
        group: 'SATURDAY (7 members)',
        company: 'GDH AGENCY (HUBE ENTERTAINMENT)',
        skills: 'He is very flexible and can execute complex choreography without any issues. Also, thanks to his somewhat rough voice, he serves as a sub-rapper.',
        knownFor: 'First hit song "Fantastic Baby," "Poison Love"',
        colorName: 'Metallic Grey',
        accentHex: '#64748b',
        character: 'Level-headed, calm, observant, very straightforward; has virtually no close personal connections.',
        strengths: 'Calm, straightforward—though sometimes in the wrong way or at the wrong time.',
        temperament: 'Phlegmatic',
        funFact: 'He hadn’t originally planned to be a GDH artist—he wanted to pursue rock—but they promised to make a name for him. That’s why his style leans more toward rock. In his attempts to keep the band together while it was on the verge of breaking up, he nearly destroyed it.',
        quote: '"Not everyone who is silent has nothing to say. Sometimes, silence is the most honest answer."',
        greetingText: "Hey. Zak Knight here. Main dancer, and sub-rapper. Words are short, but our sound is real. Turn it up, and enjoy the show.",
        voiceConfig: { pitch: 0.77, rate: 0.91, volume: 1.0, lang: 'en-US', preferredNames: ['Mark', 'Davis', 'David', 'Guy', 'Paul', 'George'], voiceIndex: 5 }
    },
    {
        id: 'ruben',
        name: 'RUBEN MONTEZ',
        role: 'LEAD VOCALIST',
        photo: 'Image/Ruben.jpg',
        signature: 'Image/signatures/ruben.png',
        bday: '27.11.2003 (23 y.o)',
        birthplace: 'Korea, Seoul',
        nationality: 'Korean',
        height: '175 cm',
        mbti: 'INFP',
        debut: '2023',
        group: 'SATURDAY (7 members)',
        company: 'GDH AGENCY (HUBE ENTERTAINMENT)',
        skills: 'High vocal range, charisma, flexibility, ability to captivate an audience, improvisation, acting',
        knownFor: 'First hit song "Fantastic Baby," "Poison Love"',
        colorName: 'Brown',
        accentHex: '#92400e',
        character: 'A shy, good-natured boy—serious and focused when the situation demands it—he rarely forms close connections with people.',
        strengths: 'Easygoing, organized, and dedicated to what he does.',
        temperament: 'Melancholic',
        funFact: 'Likes to hum or tap out a rhythm with his fingers, or draw—it helps him calm down.',
        quote: '"I don\'t have to be the loudest voice in the room. I just want to be someone you feel safe around."',
        greetingText: "Hello... I'm Ruben Montez, lead vocalist of SATURDAY. I hope our melodies bring you comfort, peace, and warmth today.",
        voiceConfig: { pitch: 0.97, rate: 0.85, volume: 0.88, lang: 'en-GB', preferredNames: ['Brian', 'Ryan', 'Connor', 'Andrew', 'Daniel', 'Google UK English Male'], voiceIndex: 6 }
    }
];

const NEWS_ARTICLES = [
    {
        id: 'coachella',
        tag: 'Festival History',
        date: 'November 2026',
        title: 'PARK JIYEON MAKES HISTORY AT COACHELLA',
        image: 'Image/Coachella.jpg',
        excerpt: 'Park Jiyeon receives a special collaboration award following his Coachella performance with Kassy Moon and Jungkook. Jiyeon personally invited Jungkook to join the stage, creating a remarkable collaboration that attracted international attention.',
        fullBody: 'Standing before tens of thousands of fans under the desert sky, Park Jiyeon delivered a landmark Coachella performance alongside Kassy Moon and special guest Jungkook. The unexpected trio blended live rock-pop arrangements with choreography that trended worldwide within minutes, earning Jiyeon the Coachella Special Collaboration Award.'
    },
    {
        id: 'documentary',
        tag: 'Film & Release',
        date: 'October 2026',
        title: 'SATURDAY REVEALS THEIR FIRST DOCUMENTARY',
        image: 'Image/Documentary.jpg',
        excerpt: 'GDH AGENCY announces a documentary about SATURDAY\'s journey, from two unsuccessful debut attempts to international recognition. The project will feature personal interviews, previously unseen backstage moments and the members\' reflections on their journey.',
        fullBody: 'Directed in collaboration with GDH AGENCY, the feature-length documentary traces SATURDAY from their earliest rehearsal rooms and two heart-wrenching failed debuts to selling out arenas. All seven members sit down candidly to share diary footage, studio disagreements, and the turning point that forged their unbreakable bond.'
    },
    {
        id: 'calvin-klein',
        tag: 'Global Fashion',
        date: 'September 2026',
        title: 'PARK JIYEON BECOMES A GLOBAL AMBASSADOR FOR CALVIN KLEIN',
        image: 'Image/CK.jpg',
        excerpt: 'Park Jiyeon has officially been announced as the new Global Ambassador for Calvin Klein. The announcement marks an important milestone in his individual career, bringing his influence into the international fashion industry.',
        fullBody: 'Minimalist tailoring meets rockstar poise: Calvin Klein unveiled Park Jiyeon as its newest Global Ambassador with a monochrome Seoul-to-London campaign. Jiyeon is set to headline upcoming seasonal editorials and attend global fashion week showcases while preparing SATURDAY’s next stadium tour.'
    },
    {
        id: 'kassy-collab',
        tag: 'Music Release',
        date: 'August 2026',
        title: 'SATURDAY ANNOUNCES SPECIAL COLLABORATIONS WITH KASSY MOON',
        image: 'Image/KasYong%60s.jpg',
        excerpt: 'GDH AGENCY has officially announced a series of special collaborations between SATURDAY and Kassy Moon. The upcoming releases will bring together the unique musical styles of both artists, creating exciting new projects for their listeners.',
        fullBody: 'Following the massive response to "Who do you want?", GDH AGENCY confirmed a multi-track collaboration series uniting SATURDAY’s signature dramatic vocals with Kassy Moon’s dreamy alt-pop production. Fans can look forward to dual music videos and limited physical collector editions right here on Weverse Shop.'
    },
    {
        id: 'satellites-project',
        tag: 'Fandom Special',
        date: 'July 2026',
        title: 'SATURDAY PREPARES A SPECIAL PROJECT FOR SATELLITES',
        image: 'Image/SD2.jpg',
        excerpt: 'SATURDAY is preparing a special project dedicated to their official fandom, Satellites (DAYLIGHT). The agency hints at exclusive content, special performances and a personal message from all seven members to thank fans for their continued support.',
        fullBody: 'To celebrate every fan who stood by them from day one, SATURDAY is launching an interactive Satellites anniversary showcase featuring acoustic stage arrangements, handwritten digital letters from all seven members, and surprise LIVE streams on Weverse.'
    }
];

const INITIAL_CART = [
    { id: 'poison-love', size: 'Big', qty: 1 },
    { id: 'black-swan', size: 'Standard', qty: 1 },
    { id: 'who-u-want', size: 'Standard', qty: 1 }
];

const ORDER_HISTORY = [
    { id: 'poison-love', orderNo: '№307538244', label: 'SD “Poison Love” (CD) (Full Big Ver.)', price: 40.20, image: 'Image/Posion-Love.png' },
    { id: 'black-swan', orderNo: '№260701958', label: 'SATURDAY “Black Swan” Coachella, Limited Edition', price: 110.34, image: 'Image/Black-Swan.png' },
    { id: 'who-u-want', orderNo: '№333947058', label: 'Who do you want? (Feat Kass Moon)', price: 78.68, image: 'Image/Who-u-want.png' },
    { id: 'no-1', orderNo: '№256948239', label: 'SD “No.1” (Vinyl) (Random Ver.)', price: 56.94, image: 'Image/No.1.png' }
];


const state = {
    theme: localStorage.getItem('ws_theme') || 'light',
    currency: { code: 'KR', symbol: '$', rate: 1 },
    country: 'Korea',
    route: 'home',
    category: 'all',
    searchQuery: '',
    sortBy: 'featured',
    catalogPage: 1,
    selectedProductId: 'who-u-want',
    selectedSize: 'Standard',
    pdGalleryIndex: 0,
    merchSlideIndex: 0,
    memberSlideIndex: 0,
    editOrderMode: false,
    promoDiscountRate: 0,
    promoCodeApplied: '',
    cart: JSON.parse(localStorage.getItem('ws_cart') || 'null') || INITIAL_CART,
    wishlist: JSON.parse(localStorage.getItem('ws_wishlist') || '[]'),
    easterFound: new Set(JSON.parse(localStorage.getItem('ws_easter') || '[]')),
    lightstickClicks: 0,
    jiyongSigClicks: 0,
    liveHearts: 0
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function formatPrice(usd) {
    const val = (usd * state.currency.rate).toFixed(2);
    return `${val}${state.currency.symbol}`;
}

function saveCart() {
    localStorage.setItem('ws_cart', JSON.stringify(state.cart));
    updateBadges();
}

function saveWishlist() {
    localStorage.setItem('ws_wishlist', JSON.stringify(state.wishlist));
    updateBadges();
}

function showToast(msg) {
    const container = $('#toastContainer');
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(30px)';
        el.style.transition = 'all 0.25s ease';
        setTimeout(() => el.remove(), 260);
    }, 3200);
}

function updateBadges() {
    const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const cartBadge = $('#cartBadge');
    const wishBadge = $('#wishlistBadge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.classList.remove('bump');
        void cartBadge.offsetWidth;
        cartBadge.classList.add('bump');
    }
    if (wishBadge) {
        wishBadge.textContent = state.wishlist.length;
    }
}

function openModal(html) {
    const modal = $('#appModal');
    $('#modalBody').innerHTML = html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
    const modal = $('#appModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}


function launchConfetti(colors = ['#de58ff', '#7106af', '#ffd859', '#ffffff', '#63f5ff']) {
    const canvas = $('#fxCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = Array.from({ length: 95 }, () => ({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 6,
        vy: 3 + Math.random() * 5,
        size: 5 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.08;
            p.rot += p.vRot;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
            ctx.restore();
        });
        frame++;
        if (frame < 160) requestAnimationFrame(tick);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
}


function unlockEasterEgg(key, title, message) {
    const isNew = !state.easterFound.has(key);
    state.easterFound.add(key);
    localStorage.setItem('ws_easter', JSON.stringify([...state.easterFound]));
    $('#easterCountNum').textContent = state.easterFound.size;
    launchConfetti();
    openModal(`
        <div style="text-align:center; padding: 10px 4px;">
            <span class="eyebrow-tag">Easter Egg Unlocked (${state.easterFound.size}/4)</span>
            <h2 id="modalTitle" style="font-family:'Fredoka',sans-serif; font-size:28px; margin:10px 0;">${title}</h2>
            <p style="font-size:16px; line-height:1.6; opacity:0.9; margin-bottom:18px;">${message}</p>
            <button type="button" class="primary-pill-btn" onclick="document.getElementById('modalCloseBtn').click()">Shine Forever! ✨</button>
        </div>
    `);
    if (isNew) showToast(`Secret ${state.easterFound.size}/4 discovered!`);
}


function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ws_theme', theme);
    const label = $('#themeLabel');
    const mobileBtn = $('#mobileThemeBtn');
    if (label) label.textContent = theme === 'light' ? 'Light' : 'Dark';
    if (mobileBtn) mobileBtn.textContent = theme === 'light' ? 'Switch to Dark 🌙' : 'Switch to Light ☀️';
}


function navigateTo(route, opts = {}) {
    const valid = ['home', 'about', 'news', 'sale', 'contacts', 'product', 'profile', 'wishlist', 'bag'];
    const target = valid.includes(route) ? route : 'home';
    state.route = target;

    $$('.page-view').forEach(sec => {
        sec.classList.toggle('active', sec.dataset.page === target);
    });

    $$('.nav-link, .mobile-nav-link').forEach(a => {
        a.classList.toggle('active', a.dataset.route === target);
    });

    if (target === 'product') renderProductDetail();
    if (target === 'wishlist') renderWishlist();
    if (target === 'bag') renderCheckout();
    if (target === 'profile') renderProfileTab(opts.ptab || 'orders');
    if (target === 'sale') renderSaleGrid();
    if (target === 'about') {
        setTimeout(() => {
            speakMemberGreeting(MEMBERS[state.memberSlideIndex]);
        }, 350);
    }

    if (window.location.hash !== `#${target}`) {
        history.replaceState(null, '', `#${target}`);
    }

    const mobileMenu = $('#mobileMenu');
    if (mobileMenu) mobileMenu.classList.remove('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(observeRevealElements, 80);
}


function addToCart(productId, size = 'Standard') {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const existing = state.cart.find(c => c.id === productId && c.size === size);
    if (existing) existing.qty += 1;
    else state.cart.push({ id: productId, size, qty: 1 });
    saveCart();
    showToast(`Added "${product.name}" (${size}) to Shopping Bag!`);
    if (state.route === 'bag') renderCheckout();
}

function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const product = PRODUCTS.find(p => p.id === productId);
    if (idx > -1) {
        state.wishlist.splice(idx, 1);
        showToast(`Removed "${product?.name}" from Wishlist`);
    } else {
        state.wishlist.push(productId);
        showToast(`Saved "${product?.name}" to Wishlist 💜`);
    }
    saveWishlist();
    renderMerchSlider();
    renderCatalogGrid();
    if (state.route === 'wishlist') renderWishlist();
    if (state.route === 'product') renderProductDetail();
}

function openProductPage(productId) {
    state.selectedProductId = productId;
    state.selectedSize = 'Standard';
    state.pdGalleryIndex = 0;
    navigateTo('product');
}


function renderMerchSlider() {
    const track = $('#merchSliderTrack');
    const dotsWrap = $('#merchSliderDots');
    if (!track || !dotsWrap) return;

    track.innerHTML = PRODUCTS.map(p => {
        const liked = state.wishlist.includes(p.id);
        return `
            <article class="merch-slide-card">
                <span class="slide-tag">${p.tag}</span>
                <div class="slide-img-wrap" data-open-product="${p.id}">
                    <img src="${p.image}" alt="${p.name}" loading="lazy">
                </div>
                <h3 class="slide-title" data-open-product="${p.id}">${p.shortName.replace('\n', '<br>')}</h3>
                <div class="slide-bottom-row">
                    <span class="slide-price">${formatPrice(p.price)}</span>
                    <div class="slide-actions">
                        <button type="button" class="mini-icon-btn ${liked ? 'liked' : ''}" data-fav="${p.id}" aria-label="Favorite">
                            <i class="fa-solid fa-heart"></i>
                        </button>
                        <button type="button" class="mini-icon-btn" data-quick-bag="${p.id}" aria-label="Quick add to bag" title="Quick add to bag">
                            <i class="fa-solid fa-bag-shopping"></i>
                        </button>
                        <button type="button" class="buy-pill-btn" data-open-product="${p.id}">Buy</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    const visibleCount = window.innerWidth <= 480 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    const maxIndex = Math.max(0, PRODUCTS.length - visibleCount);
    if (state.merchSlideIndex > maxIndex) state.merchSlideIndex = maxIndex;

    dotsWrap.innerHTML = Array.from({ length: maxIndex + 1 }, (_, i) =>
        `<button type="button" class="slider-dot ${i === state.merchSlideIndex ? 'active' : ''}" data-merch-dot="${i}" aria-label="Slide ${i + 1}"></button>`
    ).join('');

    updateMerchSliderTransform();
}

function updateMerchSliderTransform() {
    const track = $('#merchSliderTrack');
    if (!track || !track.children.length) return;
    const cardWidth = track.children[0].getBoundingClientRect().width;
    const gap = 22;
    track.style.transform = `translateX(-${state.merchSlideIndex * (cardWidth + gap)}px)`;
    $$('#merchSliderDots .slider-dot').forEach((d, i) => d.classList.toggle('active', i === state.merchSlideIndex));
}

function getFilteredProducts() {
    let list = [...PRODUCTS];
    if (state.category !== 'all') {
        list = list.filter(p => p.categories.includes(state.category));
    }
    if (state.searchQuery.trim()) {
        const q = state.searchQuery.toLowerCase();
        list = list.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.featuredArtist.toLowerCase().includes(q) ||
            p.categories.some(c => c.toLowerCase().includes(q))
        );
    }
    if (state.sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
}

function renderCatalogGrid() {
    const grid = $('#productsGrid');
    const countLabel = $('#catalogCountLabel');
    if (!grid) return;

    if (state.category === 'SD SOWOOZOO' || state.category === 'SD23') {
        const titleName = state.category === 'SD SOWOOZOO' ? 'SD SOWOOZOO Limited Release' : 'SD23 Official Archive Collection';
        if (countLabel) countLabel.textContent = `${state.category} — Coming soon!`;
        grid.innerHTML = `
            <div class="catalog-coming-soon-card">
                <span class="coming-soon-badge-lg"><i class="fa-solid fa-hourglass-half"></i> Coming Soon!</span>
                <h3>${titleName}</h3>
                <p>The exclusive <strong>${state.category}</strong> line is currently being prepared for global launch! Official Satellites membership holders will receive priority early-access drops and notifications before public release.</p>
                <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:22px;">
                    <button type="button" class="primary-pill-btn" id="csBackBtn"><i class="fa-solid fa-arrow-left"></i> View All Available Merch</button>
                    <button type="button" class="hero-pill-btn hero-pill-outline" id="csNotifyBtn"><i class="fa-solid fa-bell"></i> Notify When Available</button>
                </div>
            </div>
        `;
        $('#csBackBtn')?.addEventListener('click', () => {
            state.category = 'all';
            state.searchQuery = '';
            $('#headerSearchInput').value = '';
            $$('#categoryList a').forEach(a => a.classList.toggle('active', a.dataset.category === 'all'));
            renderCatalogGrid();
        });
        $('#csNotifyBtn')?.addEventListener('click', () => {
            openToast(`🔔 Subscribed to ${state.category} drop notifications!`);
        });
        return;
    }

    const allFiltered = getFilteredProducts();
    const perPage = 6;
    const totalPages = Math.max(1, Math.ceil(allFiltered.length / perPage));
    if (state.catalogPage > totalPages) state.catalogPage = 1;

    const start = (state.catalogPage - 1) * perPage;
    const slice = allFiltered.slice(start, start + perPage);

    if (countLabel) {
        countLabel.textContent = allFiltered.length
            ? `Showing ${slice.length} of ${allFiltered.length} releases`
            : 'No products matched your search';
    }

    if (!slice.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:48px 20px; background:var(--bg-glass); border-radius:24px;">
            <p style="font-size:18px; margin-bottom:14px;">No merch found for "${state.searchQuery || state.category}".</p>
            <button type="button" class="primary-pill-btn" id="clearCatalogBtn">Reset Filters</button>
        </div>`;
        $('#clearCatalogBtn')?.addEventListener('click', () => {
            state.category = 'all';
            state.searchQuery = '';
            $('#headerSearchInput').value = '';
            $$('#categoryList a').forEach(a => a.classList.toggle('active', a.dataset.category === 'all'));
            renderCatalogGrid();
        });
        return;
    }

    grid.innerHTML = slice.map(p => {
        const liked = state.wishlist.includes(p.id);
        return `
            <article class="product-card">
                <button type="button" class="card-fav-btn ${liked ? 'liked' : ''}" data-fav="${p.id}" aria-label="Favorite">
                    <i class="fa-solid fa-heart"></i>
                </button>
                <div class="card-image" data-open-product="${p.id}">
                    <img src="${p.image}" alt="${p.name}" loading="lazy">
                </div>
                <h2 class="product-name" data-open-product="${p.id}">${p.shortName.replace('\n', '<br>')}</h2>
                <span class="product-price">${formatPrice(p.price)}</span>
                <button type="button" class="buy-btn" data-open-product="${p.id}">Buy</button>
            </article>
        `;
    }).join('');

    const pag = $('#catalogPagination');
    if (pag) {
        pag.innerHTML = Array.from({ length: totalPages }, (_, i) =>
            `<button type="button" class="page-num ${i + 1 === state.catalogPage ? 'active' : ''}" data-page-num="${i + 1}">${i + 1}</button>`
        ).join('');
    }
}


let isSpeakingGreeting = false;
let activeMemberVoiceAudio = null;

function pickBestVoice(voices, preferredNames = [], targetLang = 'en-US', fallbackIdx = 0) {
    if (!voices || !voices.length) return null;
    const langPrefix = targetLang.split('-')[0].toLowerCase();
    const langVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(langPrefix));
    const pool = langVoices.length ? langVoices : voices;

    const isHighQuality = (v) => /natural|neural|google|online|enhanced/i.test(v.name);
    const sortedPool = [...pool].sort((a, b) => Number(isHighQuality(b)) - Number(isHighQuality(a)));

    for (const name of preferredNames) {
        const match = sortedPool.find(v => v.name.toLowerCase().includes(name.toLowerCase()));
        if (match) return match;
    }

    const exactLang = sortedPool.find(v => v.lang.toLowerCase() === targetLang.toLowerCase());
    if (exactLang) return exactLang;

    return sortedPool[fallbackIdx % sortedPool.length] || null;
}

function speakMemberGreetingFallback(member, setVoiceBtnActive, finishSpeaking) {
    if (!('speechSynthesis' in window)) {
        finishSpeaking();
        return;
    }

    const voices = window.speechSynthesis.getVoices();
    const cfg = member.voiceConfig || {};
    const text = member.greetingText || `Hello! I'm ${member.name} from SATURDAY!`;
    const u = new SpeechSynthesisUtterance(text);
    u.volume = cfg.volume ?? 1.0;
    u.pitch = cfg.pitch ?? 1.0;
    u.rate = cfg.rate ?? 1.0;
    u.lang = cfg.lang ?? 'en-US';
    const picked = pickBestVoice(voices, cfg.preferredNames, cfg.lang, cfg.voiceIndex);
    if (picked) u.voice = picked;

    u.onend = finishSpeaking;
    u.onerror = finishSpeaking;

    setVoiceBtnActive(true);
    isSpeakingGreeting = true;
    try {
        window.speechSynthesis.speak(u);
    } catch (_) {
        finishSpeaking();
    }
}

function speakMemberGreeting(member, userInitiated = false) {
    if (!member) return;

    if (activeMemberVoiceAudio) {
        try {
            activeMemberVoiceAudio.pause();
            activeMemberVoiceAudio.currentTime = 0;
        } catch (_) {}
        activeMemberVoiceAudio = null;
    }
    if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
    }

    const setVoiceBtnActive = (active) => {
        $$('.member-voice-btn').forEach(btn => {
            btn.classList.toggle('speaking', active && btn.dataset.memberId === member.id);
        });
        window.setMusicDucking?.(active);
    };

    const finishSpeaking = () => {
        setVoiceBtnActive(false);
        isSpeakingGreeting = false;
        activeMemberVoiceAudio = null;
    };

    const audio = new Audio(`Audio/voices/${member.id}.mp3`);
    audio.volume = 1.0;
    activeMemberVoiceAudio = audio;

    setVoiceBtnActive(true);
    isSpeakingGreeting = true;

    audio.addEventListener('ended', finishSpeaking, { once: true });
    audio.addEventListener('error', () => {
        if (activeMemberVoiceAudio !== audio) return;
        activeMemberVoiceAudio = null;
        speakMemberGreetingFallback(member, setVoiceBtnActive, finishSpeaking);
    }, { once: true });

    audio.play().catch(() => {
       
        finishSpeaking();
    });
}

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        try { window.speechSynthesis.getVoices(); } catch (_) {}
    };
}

function renderMembersSlider() {
    const selectorBar = $('#memberSelectorBar');
    const track = $('#memberSliderTrack');
    const dots = $('#memberSliderDots');
    if (!selectorBar || !track || !dots) return;

    selectorBar.innerHTML = MEMBERS.map((m, idx) => `
        <button type="button" class="member-pill-tab ${idx === state.memberSlideIndex ? 'active' : ''}" data-member-idx="${idx}" role="tab" aria-selected="${idx === state.memberSlideIndex}">
            <img src="${m.photo}" alt="${m.name}">
            <span>${m.name}</span>
        </button>
    `).join('');

    track.innerHTML = MEMBERS.map((m, idx) => `
        <article class="member-slide" style="--member-accent:${m.accentHex};">
            <div class="member-accent-glow" style="background:${m.accentHex};"></div>
            <div class="member-top-grid">
                <div class="member-photo-box">
                    <img src="${m.photo}" alt="${m.name}">
                </div>
                <div>
                    <h3 class="member-name-heading">${m.name}</h3>
                    <span class="member-role-badge">${m.role}</span>
                    <div class="member-voice-banner">
                        <button type="button" class="member-voice-btn" data-member-id="${m.id}" aria-label="Listen to ${m.name} introduce himself in English">
                            <i class="fa-solid fa-volume-high"></i>
                            <span>Voice Greeting (English)</span>
                            <span class="voice-eq-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
                        </button>
                        <div class="member-greeting-bubble">
                            <i class="fa-solid fa-quote-left" style="opacity:0.6; margin-right:4px;"></i>
                            "${m.greetingText}"
                        </div>
                    </div>
                    <div class="member-quick-stats">
                        <div class="member-stat-item"><strong>B-DAY:</strong> ${m.bday}</div>
                        <div class="member-stat-item"><strong>Birthplace:</strong> ${m.birthplace}</div>
                        <div class="member-stat-item"><strong>Nationality:</strong> ${m.nationality}</div>
                        <div class="member-stat-item"><strong>Height:</strong> ${m.height}</div>
                        <div class="member-stat-item"><strong>MBTI:</strong> ${m.mbti}</div>
                        <div class="member-stat-item"><strong>Debut:</strong> ${m.debut}</div>
                        <div class="member-stat-item" style="grid-column:1/-1;"><strong>Group:</strong> ${m.group}</div>
                    </div>
                </div>
            </div>

            <div class="member-dossier-body">
                <div class="dossier-item dossier-full"><strong>Company:</strong> ${m.company}</div>
                <div class="dossier-item dossier-full"><strong>Skills:</strong> ${m.skills}</div>
                <div class="dossier-item dossier-full"><strong>Known for:</strong> ${m.knownFor}</div>
                <div class="dossier-item"><strong>Representative Color:</strong> ${m.colorName}</div>
                <div class="dossier-item"><strong>Temperament:</strong> ${m.temperament}</div>
                <div class="dossier-item dossier-full"><strong>Character:</strong> ${m.character}</div>
                <div class="dossier-item dossier-full"><strong>Strengths:</strong> ${m.strengths}</div>
                <div class="dossier-item dossier-full"><strong>Fun Fact:</strong> ${m.funFact}</div>
                <div class="member-quote-box"><strong>Favorite Quote:</strong> ${m.quote}</div>
                <div class="member-signature-row">
                    <strong>Signature:</strong>
                    <img src="${m.signature}" alt="${m.name} signature" class="member-signature-img" data-sig-member="${m.id}" title="${idx === 0 ? 'Tap 3 times for a secret...' : m.name + ' signature'}">
                </div>
            </div>
        </article>
    `).join('');

    dots.innerHTML = MEMBERS.map((_, idx) => `
        <button type="button" class="slider-dot ${idx === state.memberSlideIndex ? 'active' : ''}" data-member-idx="${idx}" aria-label="Member ${idx + 1}"></button>
    `).join('');

    $$('.member-voice-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const memberId = btn.dataset.memberId;
            const targetMember = MEMBERS.find(m => m.id === memberId);
            if (targetMember) speakMemberGreeting(targetMember, true);
        });
    });

    updateMemberSliderPosition();
}

function updateMemberSliderPosition() {
    const track = $('#memberSliderTrack');
    if (!track) return;
    track.style.transform = `translateX(-${state.memberSlideIndex * 100}%)`;
    $$('#memberSelectorBar .member-pill-tab').forEach((el, i) => el.classList.toggle('active', i === state.memberSlideIndex));
    $$('#memberSliderDots .slider-dot').forEach((el, i) => el.classList.toggle('active', i === state.memberSlideIndex));
}

function goToMember(idx) {
    state.memberSlideIndex = (idx + MEMBERS.length) % MEMBERS.length;
    updateMemberSliderPosition();
    speakMemberGreeting(MEMBERS[state.memberSlideIndex]);
}

function initParallaxEngine() {
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    function updateParallax() {
        const scrollY = window.scrollY;

        const heroBg = $('#heroParallaxBg');
        if (heroBg && state.route === 'home') {
            heroBg.style.transform = `translate3d(${mouseX * -12}px, ${Math.min(scrollY * 0.25, 160) + mouseY * -10}px, 0) scale(1.08)`;
        }

     
        if (state.route === 'about') {
            const stageWrapper = $('#stageParallaxWrapper');
            if (stageWrapper) {
                const rect = stageWrapper.getBoundingClientRect();
                const offset = -rect.top;
                $$('.parallax-layer', stageWrapper).forEach(layer => {
                    const depth = parseFloat(layer.dataset.depth || '0.2');
                    layer.style.transform = `translate3d(${mouseX * depth * -38}px, ${offset * depth + mouseY * depth * -24}px, 0)`;
                });
                const mugshot = $('.about-mugshot-frame', stageWrapper);
                if (mugshot) {
                    mugshot.style.transform = `perspective(1000px) rotateY(${mouseX * 3.5}deg) rotateX(${mouseY * -2.5}deg)`;
                }
            }

            const cards = $$('.story-card');
            let activeStep = '1';
            const viewportMid = window.innerHeight * 0.52;
            cards.forEach(card => {
                const r = card.getBoundingClientRect();
                if (r.top < viewportMid) activeStep = card.dataset.bgStep;
            });
            $$('.story-bg-layer').forEach(bg => {
                bg.classList.toggle('active', bg.classList.contains(`story-bg-${activeStep}`));
            });
        }

        requestAnimationFrame(updateParallax);
    }
    requestAnimationFrame(updateParallax);
}


function renderNews() {
    const container = $('#newsListContainer');
    if (!container) return;
    container.innerHTML = NEWS_ARTICLES.map(n => `
        <article class="news-article-card reveal-on-scroll">
            <div class="news-img-wrap">
                <img src="${n.image}" alt="${n.title}" loading="lazy">
            </div>
            <div>
                <div class="news-tag-row">
                    <span class="news-badge">${n.tag}</span>
                    <span class="news-date">${n.date}</span>
                </div>
                <h2 class="news-card-title">${n.title}</h2>
                <p class="news-card-excerpt">${n.excerpt}</p>
                <button type="button" class="read-more-btn" data-news-id="${n.id}">Read Full Article</button>
            </div>
        </article>
    `).join('');
}

function renderSaleGrid() {
    const grid = $('#saleProductsGrid');
    if (!grid) return;
    const saleItems = PRODUCTS.filter(p => p.onSale);
    grid.innerHTML = saleItems.map(p => {
        const liked = state.wishlist.includes(p.id);
        const pct = Math.round((1 - p.price / p.oldPrice) * 100);
        return `
            <article class="product-card">
                <span class="sale-badge-corner">-${pct}%</span>
                <button type="button" class="card-fav-btn ${liked ? 'liked' : ''}" data-fav="${p.id}" aria-label="Favorite">
                    <i class="fa-solid fa-heart"></i>
                </button>
                <div class="card-image" data-open-product="${p.id}">
                    <img src="${p.image}" alt="${p.name}" loading="lazy">
                </div>
                <h2 class="product-name" data-open-product="${p.id}">${p.shortName.replace('\n', '<br>')}</h2>
                <span class="product-price">
                    <span class="old-price">${formatPrice(p.oldPrice)}</span>
                    ${formatPrice(p.price)}
                </span>
                <button type="button" class="buy-btn" data-open-product="${p.id}">Grab Deal</button>
            </article>
        `;
    }).join('');
}

function startSaleCountdown() {
    let totalSecs = 14 * 3600 + 38 * 60 + 52;
    setInterval(() => {
        totalSecs = totalSecs > 0 ? totalSecs - 1 : 14 * 3600;
        const h = String(Math.floor(totalSecs / 3600)).padStart(2, '0');
        const m = String(Math.floor((totalSecs % 3600) / 60)).padStart(2, '0');
        const s = String(totalSecs % 60).padStart(2, '0');
        if ($('#cdHours')) $('#cdHours').textContent = h;
        if ($('#cdMins')) $('#cdMins').textContent = m;
        if ($('#cdSecs')) $('#cdSecs').textContent = s;
    }, 1000);
}

function getSelectedSizeMultiplier() {
    if (state.selectedSize === 'Small') return 0.85;
    if (state.selectedSize === 'Big') return 1.25;
    return 1;
}

function renderProductDetail() {
    const container = $('#productDetailContainer');
    const relatedRow = $('#relatedProductsRow');
    if (!container) return;

    const p = PRODUCTS.find(item => item.id === state.selectedProductId) || PRODUCTS[3];
    const liked = state.wishlist.includes(p.id);
    const activePrice = p.price * getSelectedSizeMultiplier();

    const hasMultipleImgs = p.gallery.length > 1;

    container.innerHTML = `
        <a href="#home" class="pd-back-link" data-route="home"><i class="fa-solid fa-arrow-left"></i> Back to Catalogue</a>
        <div class="product-detail-card">
            <div>
                <div class="pd-gallery-main">
                    ${hasMultipleImgs ? '<button type="button" class="pd-gallery-arrow pd-prev" id="pdPrevImg" aria-label="Previous image"><i class="fa-solid fa-chevron-left"></i></button>' : ''}
                    <div class="pd-gallery-track" id="pdGalleryTrack" style="transform: translateX(-${state.pdGalleryIndex * 100}%)">
                        ${p.gallery.map(src => `<img src="${src}" alt="${p.name}">`).join('')}
                    </div>
                    ${hasMultipleImgs ? '<button type="button" class="pd-gallery-arrow pd-next" id="pdNextImg" aria-label="Next image"><i class="fa-solid fa-chevron-right"></i></button>' : ''}
                </div>
                ${hasMultipleImgs ? `
                <div class="pd-thumbs-row">
                    ${p.gallery.map((src, i) => `
                        <button type="button" class="pd-thumb-btn ${i === state.pdGalleryIndex ? 'active' : ''}" data-pd-thumb="${i}">
                            <img src="${src}" alt="${p.name} view ${i + 1}">
                        </button>
                    `).join('')}
                </div>` : ''}
            </div>

            <div class="pd-info-col">
                <div class="pd-title-bar">
                    <div>
                        <h1 class="pd-title">${p.name}</h1>
                        <p class="pd-artist-sub">Saturday</p>
                    </div>
                    <button type="button" class="mini-icon-btn ${liked ? 'liked' : ''}" data-fav="${p.id}" aria-label="Toggle wishlist">
                        <i class="fa-solid fa-heart"></i>
                    </button>
                </div>

                <div class="rating-pill">
                    <span>${p.rating}</span>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>
                </div>

                <div class="pd-meta-grid">
                    <div class="pd-specs">
                        <p><strong>Artist:</strong> SATURDAY</p>
                        <p><strong>Age:</strong> 16+</p>
                        <p><strong>Featured artist:</strong> ${p.featuredArtist}</p>
                        <p><strong>Genre:</strong> ${p.genre}</p>
                        <p><strong>Mood:</strong> ${p.mood}</p>
                    </div>
                    <div class="pd-purchase-meta">
                        <p><strong>Product code:</strong> ${p.code}</p>
                        <p><strong>Barcode:</strong> ${p.barcode}</p>
                        <p><strong>Selection:</strong> ${state.selectedSize}</p>
                        <div class="size-selector">
                            ${['Small', 'Standard', 'Big'].map(sz => `
                                <button type="button" class="size-btn ${state.selectedSize === sz ? 'active' : ''}" data-size="${sz}">${sz}</button>
                            `).join('')}
                        </div>
                        <p class="pd-price-large">${formatPrice(activePrice)}</p>
                        <p class="pd-stock-badge"><i class="fa-solid fa-circle-check"></i> In stock</p>
                    </div>
                </div>

                <div class="pd-actions-row">
                    <button type="button" class="add-to-cart-big" id="pdAddToCartBtn">Add to cart</button>
                    <button type="button" class="primary-pill-btn" data-route="bag">Go to Bag</button>
                </div>

                <div class="pd-description">
                    <h3>Description</h3>
                    <p>${p.description}</p>
                </div>
            </div>
        </div>
    `;

    if (relatedRow) {
        const others = PRODUCTS.filter(item => item.id !== p.id).slice(0, 4);
        relatedRow.innerHTML = others.map(item => `
            <article class="product-card">
                <div class="card-image" data-open-product="${item.id}">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <h3 class="product-name" data-open-product="${item.id}">${item.shortName.replace('\n', '<br>')}</h3>
                <span class="product-price">${formatPrice(item.price)}</span>
                <button type="button" class="buy-btn" data-open-product="${item.id}">View</button>
            </article>
        `).join('');
    }
}

function renderWishlist() {
    const grid = $('#wishlistGrid');
    if (!grid) return;
    const saved = PRODUCTS.filter(p => state.wishlist.includes(p.id));
    if (!saved.length) {
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:56px 20px; background:var(--bg-glass); border-radius:28px;">
            <i class="fa-regular fa-heart" style="font-size:44px; color:var(--brand-pink); margin-bottom:12px;"></i>
            <h2 style="margin-bottom:8px;">Your Wishlist is Empty</h2>
            <p style="color:var(--text-secondary); margin-bottom:20px;">Tap the heart icon on any SATURDAY album or merch to save it here.</p>
            <a href="#home" class="primary-pill-btn" data-route="home" style="text-decoration:none;">Explore Releases</a>
        </div>`;
        return;
    }
    grid.innerHTML = saved.map(p => `
        <article class="product-card">
            <button type="button" class="card-fav-btn liked" data-fav="${p.id}" aria-label="Remove favorite">
                <i class="fa-solid fa-heart"></i>
            </button>
            <div class="card-image" data-open-product="${p.id}">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <h2 class="product-name" data-open-product="${p.id}">${p.shortName.replace('\n', '<br>')}</h2>
            <span class="product-price">${formatPrice(p.price)}</span>
            <button type="button" class="buy-btn" data-quick-bag="${p.id}">Add to Bag</button>
        </article>
    `).join('');
}

function renderProfileTab(tab) {
    const panel = $('#profileContentPanel');
    if (!panel) return;
    $$('.profile-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.ptab === tab));

    if (tab === 'orders') {
        panel.innerHTML = `
            <h2 style="font-family:'Kavivanar',cursive; font-size:30px; margin-bottom:18px;">My order history</h2>
            <div class="order-history-list">
                ${ORDER_HISTORY.map(o => `
                    <div class="order-history-row">
                        <img src="${o.image}" alt="${o.label}">
                        <div>
                            <div class="order-item-name">${o.label}</div>
                            <div class="order-item-num">${o.orderNo}</div>
                            <button type="button" class="buy-pill-btn" data-quick-bag="${o.id}">Buy again</button>
                        </div>
                        <div class="order-item-price">${formatPrice(o.price)}</div>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (tab === 'info') {
        panel.innerHTML = `
            <h2 style="font-family:'Kavivanar',cursive; font-size:30px; margin-bottom:18px;">My Info</h2>
            <p><strong>Weverse ID:</strong> xxx_parckjiyoung</p>
            <p style="margin-top:8px;"><strong>Display Name:</strong> Park Jiyong (Satellites VIP)</p>
            <p style="margin-top:8px;"><strong>Email:</strong> jiyong.sd@gdh-hube.kr</p>
            <p style="margin-top:8px;"><strong>Region:</strong> ${state.country} · ${state.currency.code}</p>
        `;
    } else if (tab === 'address') {
        panel.innerHTML = `
            <h2 style="font-family:'Kavivanar',cursive; font-size:30px; margin-bottom:18px;">My Address</h2>
            <p><strong>Primary Shipping:</strong> Royal St. 234, London, England (DHL № 146 W1J8RE)</p>
            <p style="margin-top:10px;"><strong>Korea Pick-up Hub:</strong> Korea, Seoul, Jong-ro 22 (GDH Flagship Store)</p>
        `;
    } else if (tab === 'returns') {
        panel.innerHTML = `
            <h2 style="font-family:'Kavivanar',cursive; font-size:30px; margin-bottom:18px;">My Returns and Exchange</h2>
            <p>No active return requests. All sealed albums &amp; vinyls are eligible for 14-day DHL exchange.</p>
        `;
    } else if (tab === 'cards') {
        panel.innerHTML = `
            <h2 style="font-family:'Kavivanar',cursive; font-size:30px; margin-bottom:18px;">My Pay Cards</h2>
            <div style="background:linear-gradient(135deg,#7106af,#de58ff); color:#fff; padding:24px; border-radius:20px; max-width:360px;">
                <div style="font-size:12px; opacity:0.8;">WEVERSE PAY VISA</div>
                <div style="font-family:'JetBrains Mono',monospace; font-size:20px; margin:16px 0;">4456 •••• •••• 2784</div>
                <div style="display:flex; justify-content:space-between; font-size:13px;"><span>WILLIAM J. MORIARTY</span><span>03/30</span></div>
            </div>
        `;
    } else if (tab === 'membership') {
        panel.innerHTML = `
            <h2 style="font-family:'Kavivanar',cursive; font-size:30px; margin-bottom:18px;">Satellites Membership</h2>
            <div style="background:linear-gradient(135deg,#1b032b,#7106af); color:#fff; padding:26px; border-radius:22px; border:1px solid rgba(255,255,255,0.25);">
                <span class="eyebrow-tag light-pill">ACTIVE · GLOBAL</span>
                <h3 style="font-family:'Kavoon',cursive; font-size:28px; margin:8px 0;">SATURDAY OFFICIAL FANCLUB</h3>
                <p>Member №: SD-2023-0103 · Valid through 2027</p>
            </div>
        `;
    } else if (tab === 'live') {
        panel.innerHTML = `
            <h2 style="font-family:'Kavivanar',cursive; font-size:30px; margin-bottom:14px;">SATURDAY LIVE Studio</h2>
            <div style="position:relative; border-radius:22px; overflow:hidden; margin-bottom:16px;">
                <img src="Image/SD2.jpg" alt="SATURDAY Live Broadcast" style="width:100%; max-height:300px; object-fit:cover; display:block;">
                <span style="position:absolute; top:14px; left:14px; background:#ff2e63; color:#fff; padding:4px 12px; border-radius:999px; font-weight:700; font-size:12px;">● LIVE · 148.2K Satellites</span>
            </div>
            <p style="margin-bottom:14px;"><strong>Park Jiyong:</strong> “Satellites! Are you enjoying BTS Dynamite while shopping? Tap the heart button to send purple light!”</p>
            <button type="button" class="primary-pill-btn" id="liveHeartTapBtn">Send Purple Heart 💜 (<span id="liveHeartCount">${state.liveHearts}</span>)</button>
        `;
    }
}

function renderCheckout() {
    const listEl = $('#checkoutItemsList');
    if (!listEl) return;

    if (!state.cart.length) {
        listEl.innerHTML = `<p style="padding:20px 0;">Your Shopping Bag is empty. <a href="#home" data-route="home">Browse SATURDAY releases!</a></p>`;
    } else {
        listEl.innerHTML = state.cart.map((item, idx) => {
            const p = PRODUCTS.find(prod => prod.id === item.id);
            if (!p) return '';
            const mult = item.size === 'Small' ? 0.85 : item.size === 'Big' ? 1.25 : 1;
            const unitPrice = p.price * mult;
            const lineTotal = unitPrice * item.qty;
            return `
                <div class="checkout-item-row">
                    <img src="${p.image}" alt="${p.name}">
                    <div>
                        <div class="checkout-item-title">${p.name} (${item.size})</div>
                        <div class="checkout-item-sub">№${p.code} · 5 days shipping</div>
                        <div class="qty-controls">
                            <button type="button" class="qty-btn" data-qty-delta="-1" data-cart-idx="${idx}">-</button>
                            <span class="qty-val">${item.qty}</span>
                            <button type="button" class="qty-btn" data-qty-delta="1" data-cart-idx="${idx}">+</button>
                            ${state.editOrderMode ? `<button type="button" class="remove-item-btn" data-remove-idx="${idx}">Remove</button>` : ''}
                        </div>
                    </div>
                    <strong>${formatPrice(lineTotal)}</strong>
                </div>
            `;
        }).join('');
    }

    const subtotal = state.cart.reduce((sum, item) => {
        const p = PRODUCTS.find(prod => prod.id === item.id);
        if (!p) return sum;
        const mult = item.size === 'Small' ? 0.85 : item.size === 'Big' ? 1.25 : 1;
        return sum + p.price * mult * item.qty;
    }, 0);

    const shipping = state.cart.length ? 100 : 0;
    const discount = subtotal * state.promoDiscountRate;
    const total = Math.max(0, subtotal + shipping - discount);

    $('#checkoutSubtotal').textContent = formatPrice(subtotal);
    $('#checkoutShipping').textContent = formatPrice(shipping);
    $('#checkoutTotal').textContent = formatPrice(total);
    $('#purchaseSubmitBtn').textContent = `PURCHASE ${formatPrice(total)}`;

    const discountLine = $('#discountLine');
    if (state.promoDiscountRate > 0) {
        discountLine.classList.remove('hidden');
        $('#checkoutDiscount').textContent = `-${formatPrice(discount)}`;
    } else {
        discountLine.classList.add('hidden');
    }
}


function initDynamitePlayer() {
    const playerEl = $('#dynamitePlayer');
    const statusText = $('#playerStatusText');
    const toggleBtn = $('#playerToggleBtn');
    const muteBtn = $('#playerMuteBtn');
    const volIcon = $('#playerVolIcon');
    const collapseBtn = $('#playerCollapseBtn');
    const localAudio = $('#localDynamiteAudio');

    let mode = 'none'; 
    let ytPlayer = null;
    let isPlaying = false;
    let isMuted = false;
    let isDucked = false;
    let synthInterval = null;
    let audioCtx = null;

    window.setMusicDucking = (duck) => {
        isDucked = Boolean(duck);
        const targetMp3Vol = isMuted ? 0 : (isDucked ? 0.10 : 0.45);
        const targetYtVol = isMuted ? 0 : (isDucked ? 10 : 45);
        if (localAudio) localAudio.volume = targetMp3Vol;
        if (ytPlayer && typeof ytPlayer.setVolume === 'function') {
            try { ytPlayer.setVolume(targetYtVol); } catch (_) {}
        }
    };

    function setPlayingUI(playing, label) {
        isPlaying = playing;
        playerEl.classList.toggle('playing', playing);
        playerEl.classList.toggle('needs-unlock', !playing);
        if (label) statusText.textContent = label;
    }

    function startDiscoSynth() {
        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            if (!audioCtx) audioCtx = new Ctx();
            if (audioCtx.state === 'suspended') audioCtx.resume();
            if (synthInterval) clearInterval(synthInterval);

            const bassNotes = [164.81, 164.81, 196.0, 220.0, 246.94, 220.0, 196.0, 146.83];
            let step = 0;
            const playNote = () => {
                if (!isPlaying || isMuted || isDucked) return;
                const now = audioCtx.currentTime;
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(bassNotes[step % bassNotes.length], now);
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(now);
                osc.stop(now + 0.25);
                step++;
            };
            mode = 'synth';
            setPlayingUI(true, 'Playing Music ♪');
            playNote();
            synthInterval = setInterval(playNote, 260);
        } catch (_) {
            setPlayingUI(false, 'Tap disc to play music ♪');
        }
    }

    function stopDiscoSynth() {
        if (synthInterval) {
            clearInterval(synthInterval);
            synthInterval = null;
        }
    }

    let localAudioFailed = false;

    function attemptPlay() {
     
        if (localAudio && !localAudioFailed) {
            localAudio.volume = isMuted ? 0 : (isDucked ? 0.10 : 0.45);
            localAudio.play().then(() => {
                mode = 'mp3';
                stopDiscoSynth();
                setPlayingUI(true, 'Playing Music ♪');
            }).catch(() => {
                setPlayingUI(false, 'Tap anywhere to play ♪');
            });
            return;
        }
   
        startDiscoSynth();
    }

    function pauseAll() {
        if (localAudio && !localAudio.paused) localAudio.pause();
        stopDiscoSynth();
        setPlayingUI(false, 'Paused · Tap disc to play');
    }

    if (localAudio) {
        localAudio.addEventListener('error', () => {
            localAudioFailed = true;
        });
    }

  
    if (localAudio) {
        localAudio.addEventListener('canplaythrough', () => {
            if (!isPlaying) attemptPlay();
        }, { once: true });
    }

    const firstGestureUnlock = () => {
        if (!isPlaying) attemptPlay();
        ['pointerdown', 'keydown', 'touchstart'].forEach(evt =>
            window.removeEventListener(evt, firstGestureUnlock)
        );
    };
    ['pointerdown', 'keydown', 'touchstart'].forEach(evt =>
        window.addEventListener(evt, firstGestureUnlock, { passive: true })
    );

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isPlaying) pauseAll();
        else attemptPlay();
    });

    muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        isMuted = !isMuted;
        volIcon.className = isMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
        if (localAudio) localAudio.muted = isMuted;
        if (ytPlayer && typeof ytPlayer.setVolume === 'function') {
            isMuted ? ytPlayer.mute() : ytPlayer.unMute();
        }
    });

    collapseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playerEl.classList.toggle('minimized');
    });

    setPlayingUI(false, 'Tap anywhere to play ♪');
}

let revealObserver = null;
function observeRevealElements() {
    if (!revealObserver) {
        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.12 });
    }
    $$('.reveal-on-scroll').forEach(el => revealObserver.observe(el));
}


document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    $('#easterCountNum').textContent = state.easterFound.size;
    updateBadges();

    renderMerchSlider();
    renderCatalogGrid();
    renderMembersSlider();
    renderNews();
    startSaleCountdown();
    initParallaxEngine();
    initDynamitePlayer();

    // Handle initial hash route
    const initialHash = window.location.hash.replace('#', '');
    navigateTo(initialHash || 'home');
    window.addEventListener('hashchange', () => {
        const nextHash = window.location.hash.replace('#', '');
        if (nextHash && nextHash !== state.route) navigateTo(nextHash);
    });

   
    document.addEventListener('click', (e) => {
        const routeLink = e.target.closest('[data-route]');
        if (routeLink) {
            e.preventDefault();
            navigateTo(routeLink.dataset.route);
            return;
        }

        const openProd = e.target.closest('[data-open-product]');
        if (openProd) {
            openProductPage(openProd.dataset.openProduct);
            return;
        }

        const favBtn = e.target.closest('[data-fav]');
        if (favBtn) {
            e.stopPropagation();
            toggleWishlist(favBtn.dataset.fav);
            return;
        }

        const quickBag = e.target.closest('[data-quick-bag]');
        if (quickBag) {
            e.stopPropagation();
            addToCart(quickBag.dataset.quickBag, 'Standard');
            return;
        }

        const merchDot = e.target.closest('[data-merch-dot]');
        if (merchDot) {
            state.merchSlideIndex = Number(merchDot.dataset.merchDot);
            updateMerchSliderTransform();
            return;
        }

        const voiceBtn = e.target.closest('.member-voice-btn');
        if (voiceBtn) {
            e.stopPropagation();
            const targetMember = MEMBERS.find(m => m.id === voiceBtn.dataset.memberId);
            if (targetMember) speakMemberGreeting(targetMember, true);
            return;
        }

        const memberTab = e.target.closest('[data-member-idx]');
        if (memberTab) {
            goToMember(Number(memberTab.dataset.memberIdx));
            return;
        }

        const newsBtn = e.target.closest('[data-news-id]');
        if (newsBtn) {
            const article = NEWS_ARTICLES.find(n => n.id === newsBtn.dataset.newsId);
            if (article) {
                openModal(`
                    <img src="${article.image}" alt="${article.title}" style="width:100%; max-height:300px; object-fit:cover; border-radius:18px; margin-bottom:16px;">
                    <span class="news-badge">${article.tag}</span>
                    <h2 id="modalTitle" style="font-family:'Fredoka',sans-serif; font-size:24px; margin:10px 0;">${article.title}</h2>
                    <p style="font-size:15px; line-height:1.7; opacity:0.92;">${article.fullBody}</p>
                `);
            }
            return;
        }

        const sigImg = e.target.closest('[data-sig-member="jiyong"]');
        if (sigImg) {
            state.jiyongSigClicks++;
            if (state.jiyongSigClicks >= 3) {
                state.jiyongSigClicks = 0;
                unlockEasterEgg('jiyong-note', 'Jiyong’s Backstage Note 💜', '“Even in silence, Satellites shine brightest. Thank you for believing in SATURDAY after two failed debuts. See you on stage!” — Park Jiyong');
            } else {
                showToast(`Signature inspected (${state.jiyongSigClicks}/3)...`);
            }
            return;
        }

        const sizeBtn = e.target.closest('[data-size]');
        if (sizeBtn) {
            state.selectedSize = sizeBtn.dataset.size;
            renderProductDetail();
            return;
        }
        const pdThumb = e.target.closest('[data-pd-thumb]');
        if (pdThumb) {
            state.pdGalleryIndex = Number(pdThumb.dataset.pdThumb);
            renderProductDetail();
            return;
        }
        if (e.target.closest('#pdPrevImg')) {
            const p = PRODUCTS.find(x => x.id === state.selectedProductId) || PRODUCTS[3];
            state.pdGalleryIndex = (state.pdGalleryIndex - 1 + p.gallery.length) % p.gallery.length;
            renderProductDetail();
            return;
        }
        if (e.target.closest('#pdNextImg')) {
            const p = PRODUCTS.find(x => x.id === state.selectedProductId) || PRODUCTS[3];
            state.pdGalleryIndex = (state.pdGalleryIndex + 1) % p.gallery.length;
            renderProductDetail();
            return;
        }
        if (e.target.closest('#pdAddToCartBtn')) {
            addToCart(state.selectedProductId, state.selectedSize);
            return;
        }


        const ptabBtn = e.target.closest('[data-ptab]');
        if (ptabBtn) {
            renderProfileTab(ptabBtn.dataset.ptab);
            return;
        }
        if (e.target.closest('#profileLogoutBtn')) {
            showToast('Logged out preview — welcome back anytime, Satellites!');
            return;
        }
        if (e.target.closest('#liveHeartTapBtn')) {
            state.liveHearts++;
            $('#liveHeartCount').textContent = state.liveHearts;
            if (state.liveHearts === 5) {
                unlockEasterEgg('live-hearts', 'LIVE Heart Storm! 💖', 'SATURDAY saw your purple hearts on the LIVE broadcast! All 7 members wave at you from Seoul!');
            }
            return;
        }

      
        const qtyBtn = e.target.closest('[data-qty-delta]');
        if (qtyBtn) {
            const idx = Number(qtyBtn.dataset.cartIdx);
            const delta = Number(qtyBtn.dataset.qtyDelta);
            if (state.cart[idx]) {
                state.cart[idx].qty += delta;
                if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
                saveCart();
                renderCheckout();
            }
            return;
        }
        const remBtn = e.target.closest('[data-remove-idx]');
        if (remBtn) {
            state.cart.splice(Number(remBtn.dataset.removeIdx), 1);
            saveCart();
            renderCheckout();
            return;
        }

      
        if (!e.target.closest('.select-wrap')) {
            $$('.dropdown-menu').forEach(d => d.classList.remove('open'));
        }
        const mobileMenu = $('#mobileMenu');
        const burgerBtn = $('#burgerBtn');
        if (mobileMenu?.classList.contains('active') && !mobileMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
            mobileMenu.classList.remove('active');
        }
    });


    $('#themeToggle')?.addEventListener('click', () => applyTheme(state.theme === 'light' ? 'dark' : 'light'));
    $('#mobileThemeBtn')?.addEventListener('click', () => applyTheme(state.theme === 'light' ? 'dark' : 'light'));

   
    $('#burgerBtn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        const menu = $('#mobileMenu');
        menu.classList.toggle('active');
        $('#burgerBtn').setAttribute('aria-expanded', menu.classList.contains('active'));
    });
    $('#mobileCloseBtn')?.addEventListener('click', () => $('#mobileMenu')?.classList.remove('active'));


    $('#countryBtn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        $('#currencyDropdown').classList.remove('open');
        $('#countryDropdown').classList.toggle('open');
    });
    $('#currencyBtn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        $('#countryDropdown').classList.remove('open');
        $('#currencyDropdown').classList.toggle('open');
    });
    $('#countryDropdown')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-country]');
        if (!btn) return;
        state.country = btn.dataset.country;
        $('#countryLabel').textContent = state.country;
        $('#checkoutCountry').textContent = state.country;
        $('#shipCountry').value = state.country;
        $('#countryDropdown').classList.remove('open');
        showToast(`Shipping destination set to ${state.country}`);
    });
    $('#currencyDropdown')?.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-currency]');
        if (!btn) return;
        state.currency = { code: btn.dataset.currency, symbol: btn.dataset.symbol, rate: Number(btn.dataset.rate) };
        $('#currencyLabel').textContent = state.currency.code;
        $('#currencyDropdown').classList.remove('open');
        renderMerchSlider();
        renderCatalogGrid();
        if (state.route === 'product') renderProductDetail();
        if (state.route === 'bag') renderCheckout();
        if (state.route === 'sale') renderSaleGrid();
    });


    $('#categoryList')?.addEventListener('click', (e) => {
        const link = e.target.closest('a[data-category]');
        if (!link) return;
        e.preventDefault();
        state.category = link.dataset.category;
        state.catalogPage = 1;
        $$('#categoryList a').forEach(a => a.classList.toggle('active', a === link));
        renderCatalogGrid();
    });
    $('#resetFiltersBtn')?.addEventListener('click', () => {
        state.category = 'all';
        state.searchQuery = '';
        $('#headerSearchInput').value = '';
        $$('#categoryList a').forEach(a => a.classList.toggle('active', a.dataset.category === 'all'));
        renderCatalogGrid();
    });
    $('#sortSelect')?.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderCatalogGrid();
    });
    $('#catalogPagination')?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-page-num]');
        if (!btn) return;
        state.catalogPage = Number(btn.dataset.pageNum);
        renderCatalogGrid();
        $('#catalogSection')?.scrollIntoView({ behavior: 'smooth' });
    });

    $('#headerSearchForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = $('#headerSearchInput').value.trim();
        const lower = val.toLowerCase();
        if (['dynamite', 'bts', 'jungkook', 'satellite', 'satellites'].includes(lower)) {
            unlockEasterEgg('secret-word', 'Disco Dynamite Mode! 🪩', `You searched for "${val}" — unlocking the golden Satellites disco party! Enjoy BTS – Dynamite & try promo code <strong>SATUR7DAY</strong>!`);
            return;
        }
        state.searchQuery = val;
        state.catalogPage = 1;
        navigateTo('home');
        renderCatalogGrid();
        setTimeout(() => $('#catalogSection')?.scrollIntoView({ behavior: 'smooth' }), 150);
    });


    $('#scrollToCatalogBtn')?.addEventListener('click', () => {
        $('#catalogSection')?.scrollIntoView({ behavior: 'smooth' });
    });

    $('#merchPrevBtn')?.addEventListener('click', () => {
        const visible = window.innerWidth <= 480 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
        const max = Math.max(0, PRODUCTS.length - visible);
        state.merchSlideIndex = state.merchSlideIndex <= 0 ? max : state.merchSlideIndex - 1;
        updateMerchSliderTransform();
    });
    $('#merchNextBtn')?.addEventListener('click', () => {
        const visible = window.innerWidth <= 480 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
        const max = Math.max(0, PRODUCTS.length - visible);
        state.merchSlideIndex = state.merchSlideIndex >= max ? 0 : state.merchSlideIndex + 1;
        updateMerchSliderTransform();
    });
    let merchTimer = setInterval(() => {
        if (state.route === 'home') {
            const visible = window.innerWidth <= 480 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
            const max = Math.max(0, PRODUCTS.length - visible);
            state.merchSlideIndex = state.merchSlideIndex >= max ? 0 : state.merchSlideIndex + 1;
            updateMerchSliderTransform();
        }
    }, 4500);
    $('#merchSliderViewport')?.addEventListener('mouseenter', () => clearInterval(merchTimer));
    window.addEventListener('resize', () => {
        renderMerchSlider();
        updateMemberSliderPosition();
    });

   
    $('#memberPrevBtn')?.addEventListener('click', () => goToMember(state.memberSlideIndex - 1));
    $('#memberNextBtn')?.addEventListener('click', () => goToMember(state.memberSlideIndex + 1));

    let touchStartX = 0;
    $('#memberSliderViewport')?.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    $('#memberSliderViewport')?.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) goToMember(state.memberSlideIndex + (diff > 0 ? 1 : -1));
    });

    let merchTouchX = 0;
    $('#merchSliderViewport')?.addEventListener('touchstart', (e) => { merchTouchX = e.touches[0].clientX; }, { passive: true });
    $('#merchSliderViewport')?.addEventListener('touchend', (e) => {
        const diff = merchTouchX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) {
            diff > 0 ? $('#merchNextBtn').click() : $('#merchPrevBtn').click();
        }
    });


    $('#lightstickSecretBtn')?.addEventListener('click', () => {
        state.lightstickClicks++;
        const hero = $('#heroBanner');
        const toast = $('#lightstickModeToast');
        const modes = ['', 'mode-disco', 'mode-gold', 'mode-rainbow'];
        const names = ['Purple Ocean 💜', 'Dynamite Disco ✨', 'Golden No.1 🏆', 'Rainbow Satellites 🌈'];
        const mIdx = state.lightstickClicks % modes.length;
        hero.classList.remove('mode-disco', 'mode-gold', 'mode-rainbow');
        if (modes[mIdx]) hero.classList.add(modes[mIdx]);
        toast.textContent = `Lightstick Mode: ${names[mIdx]} (${state.lightstickClicks}/7)`;
        toast.classList.add('visible');
        if (state.lightstickClicks === 7) {
            unlockEasterEgg('lightstick-7', '7 Stars of SATURDAY! ⭐', 'You lit up all 7 Satellites! Secret VIP Promocode unlocked: <strong>SATUR7DAY</strong> (20% off in Shopping Bag).');
        }
    });

   
    $('#taejooSecretBtn')?.addEventListener('click', () => {
        unlockEasterEgg('taejoo-lore', 'Lost Archive: Chapter Zero 📼', 'Before Park Jiyong took the helm, Lee Tae-joo left behind an unreleased demo cassette titled "Before Saturday". Only true Satellites know this chapter!');
    });

   
    let keyBuffer = '';
    window.addEventListener('keydown', (e) => {
        if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;
        if (state.route === 'about') {
            if (e.key === 'ArrowLeft') goToMember(state.memberSlideIndex - 1);
            if (e.key === 'ArrowRight') goToMember(state.memberSlideIndex + 1);
        }
        keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-10);
        if (keyBuffer.includes('dynamite')) {
            keyBuffer = '';
            unlockEasterEgg('secret-word', 'Dynamite Key Sequence! 🧨', 'Cause I-I-I’m in the stars tonight! Disco mode triggered — try promo code <strong>SATUR7DAY</strong>!');
        }
    });


    $('#easterCounterBadge')?.addEventListener('click', () => {
        openModal(`
            <h2 id="modalTitle" style="font-family:'Fredoka',sans-serif; margin-bottom:10px;">Satellites Secret Hunt (${state.easterFound.size}/4)</h2>
            <p style="margin-bottom:12px;">4 hidden easter eggs are tucked across Weverse Shop:</p>
            <ul style="padding-left:20px; line-height:1.9;">
                <li>${state.easterFound.has('lightstick-7') ? '✅' : '🔒'} Tap the glowing <strong>SD Lightstick</strong> on Home 7 times</li>
                <li>${state.easterFound.has('secret-word') ? '✅' : '🔒'} Search or type <strong>"dynamite"</strong></li>
                <li>${state.easterFound.has('jiyong-note') || state.easterFound.has('taejoo-lore') ? '✅' : '🔒'} Inspect <strong>Park Jiyong’s signature</strong> (3×) or <strong>Lee Tae-joo</strong> in About Us</li>
                <li>${state.easterFound.has('live-hearts') ? '✅' : '🔒'} Send 5 purple hearts in <strong>Profile → LIVE</strong></li>
            </ul>
        `);
    });

    
    $('#editOrderBtn')?.addEventListener('click', () => {
        state.editOrderMode = !state.editOrderMode;
        $('#editOrderBtn').textContent = state.editOrderMode ? 'DONE' : 'EDIT ORDER';
        renderCheckout();
    });

    $('#confirmPromoBtn')?.addEventListener('click', () => {
        const code = $('#promoCodeInput').value.trim().toUpperCase();
        const fb = $('#promoFeedback');
        if (code === '478839216') {
            state.promoDiscountRate = 0.10;
            state.promoCodeApplied = code;
            fb.textContent = 'Promocode 478839216 applied: 10% Satellites discount!';
            fb.style.color = '#5b048d';
            launchConfetti();
        } else if (code === 'SATUR7DAY') {
            state.promoDiscountRate = 0.20;
            state.promoCodeApplied = code;
            fb.textContent = 'VIP Secret Code SATUR7DAY applied: 20% off!';
            fb.style.color = '#5b048d';
            launchConfetti();
        } else {
            state.promoDiscountRate = 0;
            fb.textContent = 'Try 478839216 (10% off) or secret code SATUR7DAY (20% off).';
            fb.style.color = '#9f1239';
        }
        renderCheckout();
    });

    $('#checkoutForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!state.cart.length) {
            showToast('Your Shopping Bag is empty!');
            return;
        }
        launchConfetti();
        const totalTxt = $('#checkoutTotal').textContent;
        const recipient = $('#shipName').value;
        openModal(`
            <div style="text-align:center;">
                <span class="eyebrow-tag">Order Confirmed</span>
                <h2 id="modalTitle" style="font-family:'Fredoka',sans-serif; font-size:30px; margin:12px 0;">Thank you, ${recipient}! 💜</h2>
                <p style="font-size:16px; margin-bottom:14px;">Your Weverse Shop order totaling <strong>${totalTxt}</strong> has been confirmed and dispatched via DHL Express.</p>
                <p style="font-size:14px; opacity:0.8; margin-bottom:22px;">Tracking № DHL-${Math.floor(100000 + Math.random() * 900000)}</p>
                <button type="button" class="primary-pill-btn" id="confirmDoneBtn">Back to Shop</button>
            </div>
        `);
        state.cart = [];
        saveCart();
        renderCheckout();
        $('#confirmDoneBtn')?.addEventListener('click', () => {
            closeModal();
            navigateTo('home');
        });
    });

    $('#contactForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent to GDH Agency Support! We will reply shortly.');
        e.target.reset();
    });

    $('#modalCloseBtn')?.addEventListener('click', closeModal);
    $('#appModal')?.addEventListener('click', (e) => {
        if (e.target === $('#appModal')) closeModal();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
});
