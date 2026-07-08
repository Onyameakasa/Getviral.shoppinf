
const platforms = [
    { name: "Facebook", icon: "assets/platform-icons/facebook.svg" },
    { name: "TikTok", icon: "assets/platform-icons/tiktok.svg" },
    { name: "Instagram", icon: "assets/platform-icons/instagram.svg" },
    { name: "YouTube", icon: "assets/platform-icons/youtube.svg" },
    { name: "Twitter (X)", icon: "assets/platform-icons/twitter.svg" },
    { name: "Telegram", icon: "assets/platform-icons/telegram.svg" },
    { name: "Spotify", icon: "assets/platform-icons/spotify.svg" },
    { name: "Audiomack", icon: "assets/platform-icons/audiomack.svg" },
    { name: "SoundCloud", icon: "assets/platform-icons/soundcloud.svg" },
    { name: "Apple Music", icon: "assets/platform-icons/apple-music.svg" },
    { name: "Boomplay", icon: "assets/platform-icons/boomplay.svg" },
    { name: "Deezer", icon: "assets/platform-icons/deezer.svg" },
    { name: "Tidal", icon: "assets/platform-icons/tidal.svg" },
    { name: "WhatsApp", icon: "assets/platform-icons/whatsapp.svg" },
    { name: "LinkedIn", icon: "assets/platform-icons/linkedin.svg" },
    { name: "Threads", icon: "assets/platform-icons/threads.svg" },
    { name: "Kwai", icon: "assets/platform-icons/kwai.svg" },
    { name: "Shopee", icon: "assets/platform-icons/shopee.svg" },
    { name: "Website Traffic", icon: "assets/platform-icons/website.svg" },
    { name: "SEO & Backlinks", icon: "assets/platform-icons/seo.svg" },
    { name: "Mobile App Installs", icon: "assets/platform-icons/mobile-app.svg" }
];

const serviceTemplates = [
    "Followers 🚀", "Likes ❤️", "Views 👀", "Comments 💬", "Shares 🔁", "Saves 🔖"
];

const packageTemplates = [
    { amount: "500", price: "$0.99", original: "$1.98" },
    { amount: "1,000", price: "$1.99", original: "$3.98" },
    { amount: "2,500", price: "$3.99", original: "$7.98" },
    { amount: "5,000", price: "$6.99", original: "$13.98" },
    { amount: "10,000", price: "$13.99", original: "$27.98" },
    { amount: "20,000", price: "$27.99", original: "$55.98" }
];

function initClone() {
    const container = document.getElementById('platforms-container');
    if (!container) return;

    platforms.forEach(p => {
        const div = document.createElement('div');
        div.className = 'platform-item flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all cursor-pointer';
        div.innerHTML = `
            <img src="${p.icon}" alt="${p.name}" class="w-12 h-12 mb-4">
            <div class="font-bold text-gray-800">${p.name}</div>
        `;
        div.onclick = () => openServiceModal(p);
        container.appendChild(div);
    });
}

function openServiceModal(platform) {
    const modal = document.getElementById('service-modal');
    document.getElementById('modal-platform-icon').src = platform.icon;
    document.getElementById('modal-platform-name').innerText = platform.name;
    
    const serviceList = document.getElementById('service-list');
    serviceList.innerHTML = '';
    
    serviceTemplates.forEach(template => {
        const serviceName = `Buy ${platform.name} ${template}`;
        const btn = document.createElement('button');
        btn.className = 'w-full text-left p-5 bg-gray-50 rounded-xl hover:bg-gray-100 flex justify-between items-center transition-colors group';
        btn.innerHTML = `
            <span class="font-semibold text-gray-700">${serviceName}</span>
            <span class="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
        `;
        btn.onclick = () => showPackagesStep(serviceName);
        serviceList.appendChild(btn);
    });

    showStep(1);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function showPackagesStep(serviceName) {
    document.getElementById('selected-service-name').innerText = serviceName;
    const packageList = document.getElementById('package-list');
    packageList.innerHTML = '';

    packageTemplates.forEach(pkg => {
        const div = document.createElement('div');
        div.className = 'p-6 border-2 border-gray-100 rounded-2xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all text-center relative overflow-hidden';
        if (pkg.amount === "10,000") {
            div.innerHTML += `<div class="absolute top-0 right-0 bg-blue-500 text-white text-[10px] px-2 py-1 rounded-bl-lg font-bold">POPULAR</div>`;
        }
        div.innerHTML += `
            <div class="text-[10px] text-red-500 font-black mb-2 tracking-wider">50% OFF</div>
            <div class="text-3xl font-black text-gray-800">${pkg.amount}</div>
            <div class="text-sm text-gray-500 font-medium mb-4">Quantity</div>
            <div class="text-gray-400 line-through text-xs mb-1">${pkg.original}</div>
            <div class="text-2xl font-black text-green-600">${pkg.price}</div>
        `;
        div.onclick = () => showFinalOrderStep(serviceName, pkg);
        packageList.appendChild(div);
    });

    showStep(2);
}

function showFinalOrderStep(serviceName, pkg) {
    document.getElementById('final-service-name').innerText = serviceName;
    document.getElementById('final-package-details').innerText = `${pkg.amount} Quantity • High Quality • Instant Start`;
    showStep(3);
}

function showStep(step) {
    const steps = ['modal-step-1', 'modal-step-2', 'modal-step-3'];
    steps.forEach((id, index) => {
        const el = document.getElementById(id);
        if (index + 1 === step) {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });
}

// Close logic
document.addEventListener('DOMContentLoaded', () => {
    initClone();
    
    const modal = document.getElementById('service-modal');
    const closeBtn = document.querySelector('.close-modal');
    
    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };
    }

    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    const backToServices = document.getElementById('back-to-services');
    if (backToServices) backToServices.onclick = () => showStep(1);

    const backToPackages = document.getElementById('back-to-packages');
    if (backToPackages) backToPackages.onclick = () => showStep(2);
});
