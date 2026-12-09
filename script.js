const translations = {
    en: {
        nav_features: "Features", nav_profiles: "Profiles", nav_gallery: "Gallery", nav_roadmap: "2.0.0 Update",
        hero_tagline: "Illuminate every frame. An every-end, cinematic and realistic shaderpack with ACES tonemapping.",
        btn_modrinth: "Download on Modrinth", btn_curseforge: "Download on CurseForge", btn_youtube: "YouTube Channel",
        sec_features: "Signature Look & Features",
        f1_title: "ACES & Atmosphere", f1_desc: "Warm sunlight, bluish moonlight, intentional soft cinematic haze, and subtle chromatic aberration on screen edges.",
        f2_title: "Volumetric & Reflections", f2_desc: "Realistic volumetric clouds, SSR water reflections, soft shadows, and dynamic handlight.",
        f3_title: "Distant Horizons", f3_desc: "Full Distant Horizons mod support for massive render distances without sacrificing cinematic quality.",
        sec_profiles: "Performance Profiles", profiles_sub: "Switch easily using the Profile button in Iris Shader Settings (from Potato to Ultra).",
        th_profile: "Profile", th_target: "Target Hardware", th_visuals: "Visual Features",
        p_potato_hw: "Integrated GPUs / Low-end laptops", p_potato_vis: "Basic ACES colors, maximum FPS boost",
        p_low_hw: "Entry-level GPUs", p_low_vis: "Light shadows, basic water reflections",
        p_med_hw: "Mid-range GPUs (GTX 1650 / RTX 3050)", p_med_vis: "Soft shadows, volumetric clouds, SSR water",
        p_high_hw: "Gaming PCs (RTX 3060 / RX 6700)", p_high_vis: "High-res clouds, detailed shadows & reflections",
        p_vhigh_hw: "Enthusiast GPUs (RTX 4070+)", p_vhigh_vis: "Near-max ray samples, crisp lighting",
        p_ultra_hw: "High-end Flagships / Screenshots", p_ultra_vis: "Maximum quality, ultra-dense volumetrics",
        sec_gallery: "In-Game Screenshots", sec_roadmap: "Planned: Version 2.0.0",
        roadmap_desc: "Currently working on a massive rewrite to GLSL 430, bringing advanced graphic editing, TAA (Temporal Anti-Aliasing), CAS (Contrast Adaptive Sharpening), and ESR technology.",
        btn_whatsapp: "Follow WhatsApp Channel for Dev Updates"
    },
    es: {
        nav_features: "Características", nav_profiles: "Perfiles", nav_gallery: "Galería", nav_roadmap: "Actualización 2.0.0",
        hero_tagline: "Ilumina cada fotograma. Un shaderpack cinematográfico y realista para todo tipo de PC con mapeo de tonos ACES.",
        btn_modrinth: "Descargar en Modrinth", btn_curseforge: "Descargar en CurseForge", btn_youtube: "Canal de YouTube",
        sec_features: "Estilo y Características",
        f1_title: "ACES y Atmósfera", f1_desc: "Luz solar cálida, luz de luna azulada, neblina cinematográfica suave y aberración cromática sutil en los bordes.",
        f2_title: "Volumetría y Reflejos", f2_desc: "Nubes volumétricas realistas, reflejos SSR en el agua, sombras suaves e iluminación dinámica en mano.",
        f3_title: "Distant Horizons", f3_desc: "Soporte completo para Distant Horizons para distancias de renderizado masivas sin perder calidad.",
        sec_profiles: "Perfiles de Rendimiento", profiles_sub: "Cambia fácilmente usando el botón Profile en los ajustes de Iris (de Potato a Ultra).",
        th_profile: "Perfil", th_target: "Hardware Recomendado", th_visuals: "Características Visuales",
        p_potato_hw: "Gráficas integradas / Laptops básicos", p_potato_vis: "Colores ACES básicos, máximo aumento de FPS",
        p_low_hw: "GPUs de gama de entrada", p_low_vis: "Sombras ligeras, reflejos básicos en el agua",
        p_med_hw: "GPUs gama media (GTX 1650 / RTX 3050)", p_med_vis: "Sombras suaves, nubes volumétricas, agua SSR",
        p_high_hw: "PC Gaming (RTX 3060 / RX 6700)", p_high_vis: "Nubes en alta resolución, sombras y reflejos detallados",
        p_vhigh_hw: "GPUs entusiastas (RTX 4070+)", p_vhigh_vis: "Muestreo de rayos casi al máximo, iluminación nítida",
        p_ultra_hw: "Gama alta / Capturas de pantalla", p_ultra_vis: "Máxima calidad, volumetría ultra densa",
        sec_gallery: "Capturas en el Juego", sec_roadmap: "Planeado: Versión 2.0.0",
        roadmap_desc: "Trabajando en una reescritura completa a GLSL 430, trayendo edición gráfica avanzada, TAA, CAS y tecnología ESR.",
        btn_whatsapp: "Sigue el canal de WhatsApp para novedades"
    },
    sk: {
        nav_features: "Funkcie", nav_profiles: "Profily", nav_gallery: "Galéria", nav_roadmap: "Update 2.0.0",
        hero_tagline: "Rozžiari každý snímok. Filmový a realistický shaderpack pre každý PC s ACES tonemappingom.",
        btn_modrinth: "Stiahnuť na Modrinth", btn_curseforge: "Stiahnuť na CurseForge", btn_youtube: "YouTube kanál",
        sec_features: "Vizuálny štýl a funkcie",
        f1_title: "ACES a Atmosféra", f1_desc: "Teplé slnečné svetlo, modrastý mesačný svit, jemný filmový opar a decentná chromatická aberácia na okrajoch.",
        f2_title: "Oblaky a Odrazy", f2_desc: "Realistické volumetrické oblaky, SSR odrazy na vode, mäkké tiene a dynamické svetlo v ruke.",
        f3_title: "Distant Horizons", f3_desc: "Plná podpora módu Distant Horizons pre obrovský dohľad bez straty filmovej kvality.",
        sec_profiles: "Výkonnostné profily", profiles_sub: "Jednoducho prepínaj cez tlačidlo Profile v nastaveniach Iris Shaderov (od Potato po Ultra).",
        th_profile: "Profil", th_target: "Odporúčaný hardvér", th_visuals: "Vizuálne nastavenia",
        p_potato_hw: "Integrované grafiky / Slabšie notebooky", p_potato_vis: "Základné ACES farby, maximálny nárast FPS",
        p_low_hw: "Základné herné grafiky", p_low_vis: "Ľahké tiene, základné odrazy vody",
        p_med_hw: "Stredná trieda (GTX 1650 / RTX 3050)", p_med_vis: "Mäkké tiene, volumetrické oblaky, SSR voda",
        p_high_hw: "Herné PC (RTX 3060 / RX 6700)", p_high_vis: "Oblaky vo vysokom rozlíšení, detailné tiene a odrazy",
        p_vhigh_hw: "Výkonné GPU (RTX 4070+)", p_vhigh_vis: "Takmer maximálne vzorkovanie lúčov, ostré nasvietenie",
        p_ultra_hw: "Najvýkonnejšie zostavy / Screenshoty", p_ultra_vis: "Maximálna kvalita, ultra hustá volumetria",
        sec_gallery: "Screenshoty z hry", sec_roadmap: "Plánované: Verzia 2.0.0",
        roadmap_desc: "Aktuálne pracujem na prepísaní do GLSL 430, čo prinesie pokročilé grafické úpravy, TAA, CAS a technológiu ESR.",
        btn_whatsapp: "Sleduj WhatsApp kanál pre novinky z vývoja"
    },
    cs: {
        nav_features: "Funkce", nav_profiles: "Profily", nav_gallery: "Galerie", nav_roadmap: "Update 2.0.0",
        hero_tagline: "Prosvětli každý snímek. Filmový a realistický shaderpack pro každé PC s ACES tonemappingem.",
        btn_modrinth: "Stáhnout na Modrinth", btn_curseforge: "Stáhnout na CurseForge", btn_youtube: "YouTube kanál",
        sec_features: "Vizuální styl a funkce",
        f1_title: "ACES a Atmosféra", f1_desc: "Teplé sluneční světlo, namodralý měsíční svit, jemný filmový opar a decentní chromatická aberace na okrajích.",
        f2_title: "Mraky a Odrazy", f2_desc: "Realistické volumetrické mraky, SSR odrazy na vodě, měkké stíny a dynamické světlo v ruce.",
        f3_title: "Distant Horizons", f3_desc: "Plná podpora módu Distant Horizons pro obrovský dohled bez ztráty filmové kvality.",
        sec_profiles: "Výkonnostní profily", profiles_sub: "Snadno přepínej přes tlačítko Profile v nastavení Iris Shaderů (od Potato po Ultra).",
        th_profile: "Profil", th_target: "Doporučený hardware", th_visuals: "Vizuální nastavení",
        p_potato_hw: "Integrované grafiky / Slabší notebooky", p_potato_vis: "Základní ACES barvy, maximální nárůst FPS",
        p_low_hw: "Základní herní grafiky", p_low_vis: "Lehké stíny, základní odrazy vody",
        p_med_hw: "Střední třída (GTX 1650 / RTX 3050)", p_med_vis: "Měkké stíny, volumetrické mraky, SSR voda",
        p_high_hw: "Herní PC (RTX 3060 / RX 6700)", p_high_vis: "Mraky ve vysokém rozlišení, detailní stíny a odrazy",
        p_vhigh_hw: "Výkonné GPU (RTX 4070+)", p_vhigh_vis: "Téměř maximální vzorkování paprsků, ostré nasvícení",
        p_ultra_hw: "Nejvýkonnější sestavy / Screenshoty", p_ultra_vis: "Maximální kvalita, ultra hustá volumetrie",
        sec_gallery: "Screenshoty ze hry", sec_roadmap: "Plánováno: Verze 2.0.0",
        roadmap_desc: "Aktuálně pracuji na přepsání do GLSL 430, což přinese pokročilé grafické úpravy, TAA, CAS a technologii ESR.",
        btn_whatsapp: "Sleduj WhatsApp kanál pro novinky z vývoje"
    }
};

function setLang(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    document.querySelectorAll('.lang-switch button').forEach(btn => btn.classList.remove('active'));
    document.getElementById('btn-' + lang).classList.add('active');
    localStorage.setItem('elumination_lang', lang);
}

function openLightbox(src) {
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox').style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

// Load saved language or default to EN
const savedLang = localStorage.getItem('elumination_lang') || 'en';
setLang(savedLang);

