// document.addEventListener('DOMContentLoaded', () => {
    
//     // --- 1. CLOCK & PILLS ---
//     const clockFace = document.getElementById('clock-ticks'); const datePill = document.getElementById('date-pill');
//     for (let i = 0; i < 60; i++) {
//         const tick = document.createElement('div'); tick.classList.add('tick');
//         tick.style.transform = `translate(-50%, -50%) rotate(${i * 6}deg) translateY(-65px)`;
//         if (i % 5 === 0) { tick.style.height = '6px'; tick.style.width = '2px'; tick.style.background = 'rgba(255,255,255,0.9)'; }
//         clockFace.appendChild(tick);
//     }
//     function updateClock() {
//         const now = new Date();
//         const seconds = now.getSeconds(); const minutes = now.getMinutes(); const hours = now.getHours();
//         const secondDegrees = ((seconds / 60) * 360); const minuteDegrees = ((minutes / 60) * 360) + ((seconds/60)*6);
//         const hourDegrees = ((hours / 12) * 360) + ((minutes/60)*30);
//         document.querySelector('.second-hand').style.transform = `rotate(${secondDegrees}deg)`;
//         document.querySelector('.minute-hand').style.transform = `rotate(${minuteDegrees}deg)`;
//         document.querySelector('.hour-hand').style.transform = `rotate(${hourDegrees}deg)`;
//         const options = { weekday: 'short', month: 'short', day: 'numeric' };
//         datePill.innerText = now.toLocaleDateString('en-US', options);
//     }
//     setInterval(updateClock, 1000); updateClock();

//     // --- 2. GOOGLE APPS LAUNCHER ---
//     const appsBtn = document.getElementById('apps-btn'); const appsMenu = document.getElementById('google-apps-menu'); const toggleGApps = document.getElementById('toggle-google-apps'); const gAppsWrapper = document.getElementById('apps-launcher-wrapper');
//     const googleApps = [
//         { name: 'Account', url: 'https://myaccount.google.com', icon: 'https://lh3.googleusercontent.com/COxitq8kCuVtIeQzdnd38w35t1i8iq2_13tW7e2qVpL_zX6QG7s3z0_8y9y8=w36-h36' },
//         { name: 'Search', url: 'https://google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
//         { name: 'Maps', url: 'https://maps.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Google_Maps_icon_%282020%29.svg' },
//         { name: 'YouTube', url: 'https://youtube.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg' },
//         { name: 'Play', url: 'https://play.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Play_Arrow_logo.svg' },
//         { name: 'News', url: 'https://news.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/da/Google_News_icon.svg' },
//         { name: 'Gmail', url: 'https://mail.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg' },
//         { name: 'Meet', url: 'https://meet.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Google_Meet_icon_%282020%29.svg' },
//         { name: 'Drive', url: 'https://drive.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg' },
//         { name: 'Calendar', url: 'https://calendar.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg' },
//         { name: 'Translate', url: 'https://translate.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Google_Translate_logo.svg' },
//         { name: 'Photos', url: 'https://photos.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Google_Photos_icon_2024.svg' },
//         { name: 'Forms', url: 'https://docs.google.com/forms', icon: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Google_Forms_2020_Logo.svg' },
//         { name: 'Keep', url: 'https://keep.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Google_Keep_icon_%282020%29.svg' },
//         { name: 'Finance', url: 'https://www.google.com/finance', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Google_Finance_icon.svg' },
//         { name: 'Google Ads', url: 'https://ads.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Ads_logo.svg' },
//         { name: 'Analytics', url: 'https://analytics.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Google_Analytics_icon.svg' },
//         { name: 'Passwords', url: 'https://passwords.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Google_Password_Manager_logo.svg' },
//         { name: 'Google One', url: 'https://one.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Google_One_icon.svg' },
//         { name: 'Travel', url: 'https://www.google.com/travel', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Google_Travel_icon.svg' },
//         { name: 'Classroom', url: 'https://classroom.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Google_Classroom_Logo.svg' },
//         { name: 'Books', url: 'https://books.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Google_Books_logo_2015.svg' },
//         { name: 'Blogger', url: 'https://www.blogger.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Blogger.svg' },
//         { name: 'Earth', url: 'https://earth.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Google_Earth_Icon_2020.svg' }
//     ];
//     function renderGoogleApps() { appsMenu.innerHTML = ''; googleApps.forEach(app => { const a = document.createElement('a'); a.className = 'g-app-item'; a.href = app.url; a.target = '_blank'; const img = document.createElement('img'); img.src = app.icon; img.onerror = () => { img.src = `https://www.google.com/s2/favicons?domain=${new URL(app.url).hostname}&sz=64`; }; const span = document.createElement('span'); span.innerText = app.name; a.appendChild(img); a.appendChild(span); appsMenu.appendChild(a); }); } renderGoogleApps();
//     appsBtn.addEventListener('click', (e) => { e.stopPropagation(); appsMenu.classList.toggle('active'); }); document.addEventListener('click', (e) => { if (!appsMenu.contains(e.target) && !appsBtn.contains(e.target)) appsMenu.classList.remove('active'); });
//     const savedGAppsToggle = localStorage.getItem('showGoogleApps'); if (savedGAppsToggle === 'false') { toggleGApps.checked = false; gAppsWrapper.style.display = 'none'; } else { toggleGApps.checked = true; gAppsWrapper.style.display = 'block'; } toggleGApps.addEventListener('change', (e) => { if(e.target.checked) { gAppsWrapper.style.display = 'block'; localStorage.setItem('showGoogleApps', 'true'); } else { gAppsWrapper.style.display = 'none'; localStorage.setItem('showGoogleApps', 'false'); } });

//     // --- 3. BATTERY ---
//     const battCircle = document.getElementById('batt-circle'); const battLevelText = document.getElementById('batt-level'); const battWidget = document.getElementById('battery-widget'); const toggleBattery = document.getElementById('toggle-battery');
//     function updateBattery() { navigator.getBattery().then(battery => { function update() { const level = Math.floor(battery.level * 100); battLevelText.innerText = `${level}%`; const circumference = 201; battCircle.style.strokeDasharray = `${circumference} ${circumference}`; const offset = circumference - (level / 100) * circumference; battCircle.style.strokeDashoffset = offset; } update(); battery.addEventListener('levelchange', update); battery.addEventListener('chargingchange', update); }); } if(navigator.getBattery) updateBattery();
//     const savedBattToggle = localStorage.getItem('showBatteryWidget'); if (savedBattToggle === 'false') { toggleBattery.checked = false; battWidget.style.display = 'none'; } toggleBattery.addEventListener('change', (e) => { if(e.target.checked) { battWidget.style.display = 'flex'; localStorage.setItem('showBatteryWidget', 'true'); } else { battWidget.style.display = 'none'; localStorage.setItem('showBatteryWidget', 'false'); } });

//     // --- 4. CLOCK PILLS & TOGGLES ---
//     const customTextPill = document.getElementById('custom-text-pill'); const customTextInput = document.getElementById('custom-text-input'); const togglePills = document.getElementById('toggle-pills'); const pillsContainer = document.getElementById('info-pills-container');
//     const savedText = localStorage.getItem('watchCustomText') || "Jay Dwarkadhish 🙏"; const safeText = savedText.slice(0, 25); customTextPill.innerText = safeText; customTextInput.value = safeText;
//     const savedToggle = localStorage.getItem('showWatchPills'); if (savedToggle === 'false') { togglePills.checked = false; pillsContainer.style.display = 'none'; } else { togglePills.checked = true; pillsContainer.style.display = 'flex'; }
//     customTextInput.addEventListener('input', (e) => { let text = e.target.value || "Welcome"; if (text.length > 25) { text = text.slice(0, 25); e.target.value = text; } customTextPill.innerText = text; localStorage.setItem('watchCustomText', text); });
//     togglePills.addEventListener('change', (e) => { if (e.target.checked) { pillsContainer.style.display = 'flex'; localStorage.setItem('showWatchPills', 'true'); } else { pillsContainer.style.display = 'none'; localStorage.setItem('showWatchPills', 'false'); } });

//     // --- 5. THEME & WALLPAPER ---
//     const bgLayer = document.getElementById('bg-layer'); const liquidBg = document.getElementById('liquid-bg'); const uploadInput = document.getElementById('wallpaper-upload'); const uploadBtn = document.getElementById('upload-btn'); const deleteWpBtn = document.getElementById('delete-wallpaper');
//     const savedWallpaper = localStorage.getItem('customWallpaper'); if (savedWallpaper) applyWallpaper(savedWallpaper);
//     function applyWallpaper(imageData) { bgLayer.style.backgroundImage = `url(${imageData})`; liquidBg.style.opacity = '0'; deleteWpBtn.style.display = 'flex'; }
//     function removeWallpaper() { bgLayer.style.backgroundImage = 'none'; liquidBg.style.opacity = '1'; localStorage.removeItem('customWallpaper'); deleteWpBtn.style.display = 'none'; uploadInput.value = ''; }
//     function resizeAndSave(file) { const reader = new FileReader(); reader.readAsDataURL(file); reader.onload = (event) => { const img = new Image(); img.src = event.target.result; img.onload = () => { const canvas = document.createElement('canvas'); let width = img.width; let height = img.height; const MAX_WIDTH = 1920; const MAX_HEIGHT = 1080; if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } } else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } } canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, width, height); const dataUrl = canvas.toDataURL('image/jpeg', 0.8); try { localStorage.setItem('customWallpaper', dataUrl); applyWallpaper(dataUrl); } catch (e) { alert("Image too large."); } }; }; }
//     uploadBtn.addEventListener('click', () => uploadInput.click()); uploadInput.addEventListener('change', (e) => { if(e.target.files[0]) resizeAndSave(e.target.files[0]); }); deleteWpBtn.addEventListener('click', removeWallpaper); if(!savedWallpaper) deleteWpBtn.style.display = 'none';
    
//     // Theme Color Logic
//     function hexToRgb(hex) { let r = 0, g = 0, b = 0; if (hex.length == 4) { r = "0x" + hex[1] + hex[1]; g = "0x" + hex[2] + hex[2]; b = "0x" + hex[3] + hex[3]; } else if (hex.length == 7) { r = "0x" + hex[1] + hex[2]; g = "0x" + hex[3] + hex[4]; b = "0x" + hex[5] + hex[6]; } return { r: +r, g: +g, b: +b }; }
//     function setTheme(hexColor) { 
//         localStorage.setItem('themeColor', hexColor); 
//         const root = document.documentElement; root.style.setProperty('--accent', hexColor); root.style.setProperty('--blob-1', hexColor); 
//         const rgb = hexToRgb(hexColor); root.style.setProperty('--blob-2', `rgba(${rgb.r}, ${rgb.g}, ${255}, 1)`); root.style.setProperty('--blob-3', `rgba(${255}, ${rgb.g}, ${rgb.b}, 1)`); 
//     }
//     const savedThemeColor = localStorage.getItem('themeColor'); if (savedThemeColor) { setTheme(savedThemeColor); document.getElementById('custom-theme-color').value = savedThemeColor; }
//     document.querySelectorAll('.color-option:not(.custom-picker)').forEach(circle => { circle.addEventListener('click', () => setTheme(circle.getAttribute('data-color'))); }); 
//     document.getElementById('custom-theme-color').addEventListener('input', (e) => setTheme(e.target.value));

//     // --- 6. DOCK ---
//     const dockContainer = document.getElementById('dock-container'); const manageList = document.getElementById('manage-dock-list'); const addDockBtn = document.getElementById('add-dock-item'); const titleInput = document.getElementById('dock-title'); const urlInput = document.getElementById('dock-url'); const resetDockBtn = document.getElementById('reset-dock');
//     const defaultShortcuts = [{ name: 'ChatGPT', url: 'https://chat.openai.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg' }, { name: 'Gemini', url: 'https://gemini.google.com', icon: 'https://www.gstatic.com/lamda/images/gemini_favicon_f069958c85030c69fc2a.png' }];
//     let dockItems = JSON.parse(localStorage.getItem('dockShortcuts')) || defaultShortcuts;
//     function renderDock() { dockContainer.innerHTML = ''; manageList.innerHTML = ''; dockItems.forEach((item, index) => { const el = document.createElement('a'); el.className = 'dock-item'; el.href = item.url; el.target = '_blank'; el.setAttribute('title', item.name); const img = document.createElement('img'); img.src = item.icon; img.onerror = () => { img.src = `https://www.google.com/s2/favicons?domain=${new URL(item.url).hostname}&sz=128`; }; el.appendChild(img); dockContainer.appendChild(el); const li = document.createElement('li'); li.className = 'shortcut-item'; li.innerHTML = `<div class="shortcut-info"><img src="${item.icon}" onerror="this.src='https://www.google.com/s2/favicons?domain=${new URL(item.url).hostname}&sz=64'"><span>${item.name}</span></div><div class="delete-btn" data-index="${index}"><i class="fas fa-trash"></i></div>`; manageList.appendChild(li); }); document.querySelectorAll('.delete-btn').forEach(btn => { btn.addEventListener('click', (e) => { dockItems.splice(e.currentTarget.getAttribute('data-index'), 1); localStorage.setItem('dockShortcuts', JSON.stringify(dockItems)); renderDock(); }); }); }
//     addDockBtn.addEventListener('click', () => { const title = titleInput.value.trim(); let url = urlInput.value.trim(); if (title && url) { if (!url.startsWith('http')) url = 'https://' + url; const domain = new URL(url).hostname; const iconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`; dockItems.push({ name: title, url: url, icon: iconUrl }); localStorage.setItem('dockShortcuts', JSON.stringify(dockItems)); renderDock(); titleInput.value = ''; urlInput.value = ''; } });
//     resetDockBtn.addEventListener('click', () => { if(confirm("Reset dock?")) { dockItems = [...defaultShortcuts]; localStorage.setItem('dockShortcuts', JSON.stringify(dockItems)); renderDock(); } }); renderDock();

//     const menuBtn = document.getElementById('menu-btn'); const sidebar = document.getElementById('settings-sidebar'); const closeSettings = document.getElementById('close-settings');
//     menuBtn.addEventListener('click', () => sidebar.classList.add('open')); closeSettings.addEventListener('click', () => sidebar.classList.remove('open'));
//     document.addEventListener('click', (e) => { if (!sidebar.contains(e.target) && !menuBtn.contains(e.target) && !e.target.closest('input')) sidebar.classList.remove('open'); });
    
//     // Search (NEW TAB + CLEAR TEXT FIX)
//     document.getElementById('search-input').addEventListener('keypress', (e) => { 
//         if (e.key === 'Enter') {
//             const query = e.target.value;
//             if(query) {
//                 window.open(`https://www.google.com/search?q=${query}`, '_blank');
//                 e.target.value = ''; // <--- Clears input
//             }
//         }
//     });
// });

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CLOCK & PILLS ---
    const clockFace = document.getElementById('clock-ticks'); const datePill = document.getElementById('date-pill');
    for (let i = 0; i < 60; i++) {
        const tick = document.createElement('div'); tick.classList.add('tick');
        tick.style.transform = `translate(-50%, -50%) rotate(${i * 6}deg) translateY(-65px)`;
        if (i % 5 === 0) { tick.style.height = '6px'; tick.style.width = '2px'; tick.style.background = 'rgba(255,255,255,0.9)'; }
        clockFace.appendChild(tick);
    }
    function updateClock() {
        const now = new Date();
        const seconds = now.getSeconds(); const minutes = now.getMinutes(); const hours = now.getHours();
        const secondDegrees = ((seconds / 60) * 360); const minuteDegrees = ((minutes / 60) * 360) + ((seconds/60)*6);
        const hourDegrees = ((hours / 12) * 360) + ((minutes/60)*30);
        document.querySelector('.second-hand').style.transform = `rotate(${secondDegrees}deg)`;
        document.querySelector('.minute-hand').style.transform = `rotate(${minuteDegrees}deg)`;
        document.querySelector('.hour-hand').style.transform = `rotate(${hourDegrees}deg)`;
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        datePill.innerText = now.toLocaleDateString('en-US', options);
    }
    setInterval(updateClock, 1000); updateClock();

    // --- 2. GOOGLE APPS LAUNCHER ---
    const appsBtn = document.getElementById('apps-btn'); const appsMenu = document.getElementById('google-apps-menu'); const toggleGApps = document.getElementById('toggle-google-apps'); const gAppsWrapper = document.getElementById('apps-launcher-wrapper');
    const googleApps = [
        { name: 'Account', url: 'https://myaccount.google.com', icon: 'https://lh3.googleusercontent.com/COxitq8kCuVtIeQzdnd38w35t1i8iq2_13tW7e2qVpL_zX6QG7s3z0_8y9y8=w36-h36' },
        { name: 'Search', url: 'https://google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
        { name: 'Maps', url: 'https://maps.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Google_Maps_icon_%282020%29.svg' },
        { name: 'YouTube', url: 'https://youtube.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg' },
        { name: 'Play', url: 'https://play.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Play_Arrow_logo.svg' },
        { name: 'News', url: 'https://news.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/da/Google_News_icon.svg' },
        { name: 'Gmail', url: 'https://mail.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg' },
        { name: 'Meet', url: 'https://meet.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Google_Meet_icon_%282020%29.svg' },
        { name: 'Drive', url: 'https://drive.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Google_Drive_icon_%282020%29.svg' },
        { name: 'Calendar', url: 'https://calendar.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg' },
        { name: 'Translate', url: 'https://translate.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d7/Google_Translate_logo.svg' },
        { name: 'Photos', url: 'https://photos.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Google_Photos_icon_2024.svg' },
        { name: 'Forms', url: 'https://docs.google.com/forms', icon: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Google_Forms_2020_Logo.svg' },
        { name: 'Keep', url: 'https://keep.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Google_Keep_icon_%282020%29.svg' },
        { name: 'Finance', url: 'https://www.google.com/finance', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Google_Finance_icon.svg' },
        { name: 'Google Ads', url: 'https://ads.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Ads_logo.svg' },
        { name: 'Analytics', url: 'https://analytics.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Google_Analytics_icon.svg' },
        { name: 'Passwords', url: 'https://passwords.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Google_Password_Manager_logo.svg' },
        { name: 'Google One', url: 'https://one.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Google_One_icon.svg' },
        { name: 'Travel', url: 'https://www.google.com/travel', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Google_Travel_icon.svg' },
        { name: 'Classroom', url: 'https://classroom.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Google_Classroom_Logo.svg' },
        { name: 'Books', url: 'https://books.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Google_Books_logo_2015.svg' },
        { name: 'Blogger', url: 'https://www.blogger.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Blogger.svg' },
        { name: 'Earth', url: 'https://earth.google.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Google_Earth_Icon_2020.svg' }
    ];
    function renderGoogleApps() { appsMenu.innerHTML = ''; googleApps.forEach(app => { const a = document.createElement('a'); a.className = 'g-app-item'; a.href = app.url; a.target = '_blank'; const img = document.createElement('img'); img.src = app.icon; img.onerror = () => { img.src = `https://www.google.com/s2/favicons?domain=${new URL(app.url).hostname}&sz=64`; }; const span = document.createElement('span'); span.innerText = app.name; a.appendChild(img); a.appendChild(span); appsMenu.appendChild(a); }); } renderGoogleApps();
    appsBtn.addEventListener('click', (e) => { e.stopPropagation(); appsMenu.classList.toggle('active'); }); document.addEventListener('click', (e) => { if (!appsMenu.contains(e.target) && !appsBtn.contains(e.target)) appsMenu.classList.remove('active'); });
    const savedGAppsToggle = localStorage.getItem('showGoogleApps'); if (savedGAppsToggle === 'false') { toggleGApps.checked = false; gAppsWrapper.style.display = 'none'; } else { toggleGApps.checked = true; gAppsWrapper.style.display = 'block'; } toggleGApps.addEventListener('change', (e) => { if(e.target.checked) { gAppsWrapper.style.display = 'block'; localStorage.setItem('showGoogleApps', 'true'); } else { gAppsWrapper.style.display = 'none'; localStorage.setItem('showGoogleApps', 'false'); } });

    // --- 3. BATTERY ---
    const battCircle = document.getElementById('batt-circle'); const battLevelText = document.getElementById('batt-level'); const battWidget = document.getElementById('battery-widget'); const toggleBattery = document.getElementById('toggle-battery');
    function updateBattery() { navigator.getBattery().then(battery => { function update() { const level = Math.floor(battery.level * 100); battLevelText.innerText = `${level}%`; const circumference = 201; battCircle.style.strokeDasharray = `${circumference} ${circumference}`; const offset = circumference - (level / 100) * circumference; battCircle.style.strokeDashoffset = offset; } update(); battery.addEventListener('levelchange', update); battery.addEventListener('chargingchange', update); }); } if(navigator.getBattery) updateBattery();
    const savedBattToggle = localStorage.getItem('showBatteryWidget'); if (savedBattToggle === 'false') { toggleBattery.checked = false; battWidget.style.display = 'none'; } toggleBattery.addEventListener('change', (e) => { if(e.target.checked) { battWidget.style.display = 'flex'; localStorage.setItem('showBatteryWidget', 'true'); } else { battWidget.style.display = 'none'; localStorage.setItem('showBatteryWidget', 'false'); } });

    // --- 4. CLOCK PILLS & TOGGLES ---
    const customTextPill = document.getElementById('custom-text-pill'); const customTextInput = document.getElementById('custom-text-input'); const togglePills = document.getElementById('toggle-pills'); const pillsContainer = document.getElementById('info-pills-container');
    const savedText = localStorage.getItem('watchCustomText') || "Jay Dwarkadhish 🙏"; const safeText = savedText.slice(0, 25); customTextPill.innerText = safeText; customTextInput.value = safeText;
    const savedToggle = localStorage.getItem('showWatchPills'); if (savedToggle === 'false') { togglePills.checked = false; pillsContainer.style.display = 'none'; } else { togglePills.checked = true; pillsContainer.style.display = 'flex'; }
    customTextInput.addEventListener('input', (e) => { let text = e.target.value || "Welcome"; if (text.length > 25) { text = text.slice(0, 25); e.target.value = text; } customTextPill.innerText = text; localStorage.setItem('watchCustomText', text); });
    togglePills.addEventListener('change', (e) => { if (e.target.checked) { pillsContainer.style.display = 'flex'; localStorage.setItem('showWatchPills', 'true'); } else { pillsContainer.style.display = 'none'; localStorage.setItem('showWatchPills', 'false'); } });

    // --- 5. THEME & WALLPAPER ---
    const bgLayer = document.getElementById('bg-layer'); const liquidBg = document.getElementById('liquid-bg'); const uploadInput = document.getElementById('wallpaper-upload'); const uploadBtn = document.getElementById('upload-btn'); const deleteWpBtn = document.getElementById('delete-wallpaper');
    const savedWallpaper = localStorage.getItem('customWallpaper'); if (savedWallpaper) applyWallpaper(savedWallpaper);
    function applyWallpaper(imageData) { bgLayer.style.backgroundImage = `url(${imageData})`; liquidBg.style.opacity = '0'; deleteWpBtn.style.display = 'flex'; }
    function removeWallpaper() { bgLayer.style.backgroundImage = 'none'; liquidBg.style.opacity = '1'; localStorage.removeItem('customWallpaper'); deleteWpBtn.style.display = 'none'; uploadInput.value = ''; }
    function resizeAndSave(file) { const reader = new FileReader(); reader.readAsDataURL(file); reader.onload = (event) => { const img = new Image(); img.src = event.target.result; img.onload = () => { const canvas = document.createElement('canvas'); let width = img.width; let height = img.height; const MAX_WIDTH = 1920; const MAX_HEIGHT = 1080; if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } } else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } } canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0, width, height); const dataUrl = canvas.toDataURL('image/jpeg', 0.8); try { localStorage.setItem('customWallpaper', dataUrl); applyWallpaper(dataUrl); } catch (e) { alert("Image too large."); } }; }; }
    uploadBtn.addEventListener('click', () => uploadInput.click()); uploadInput.addEventListener('change', (e) => { if(e.target.files[0]) resizeAndSave(e.target.files[0]); }); deleteWpBtn.addEventListener('click', removeWallpaper); if(!savedWallpaper) deleteWpBtn.style.display = 'none';
    
    function hexToRgb(hex) { let r = 0, g = 0, b = 0; if (hex.length == 4) { r = "0x" + hex[1] + hex[1]; g = "0x" + hex[2] + hex[2]; b = "0x" + hex[3] + hex[3]; } else if (hex.length == 7) { r = "0x" + hex[1] + hex[2]; g = "0x" + hex[3] + hex[4]; b = "0x" + hex[5] + hex[6]; } return { r: +r, g: +g, b: +b }; }
    function setTheme(hexColor) { 
        localStorage.setItem('themeColor', hexColor); 
        const root = document.documentElement; root.style.setProperty('--accent', hexColor); root.style.setProperty('--blob-1', hexColor); 
        const rgb = hexToRgb(hexColor); root.style.setProperty('--blob-2', `rgba(${rgb.r}, ${rgb.g}, ${255}, 1)`); root.style.setProperty('--blob-3', `rgba(${255}, ${rgb.g}, ${rgb.b}, 1)`); 
    }
    const savedThemeColor = localStorage.getItem('themeColor'); if (savedThemeColor) { setTheme(savedThemeColor); document.getElementById('custom-theme-color').value = savedThemeColor; }
    document.querySelectorAll('.color-option:not(.custom-picker)').forEach(circle => { circle.addEventListener('click', () => setTheme(circle.getAttribute('data-color'))); }); 
    document.getElementById('custom-theme-color').addEventListener('input', (e) => setTheme(e.target.value));

    // --- 6. DOCK SYSTEM (FIXED CSP ERROR) ---
    const dockContainer = document.getElementById('dock-container');
    const manageList = document.getElementById('manage-dock-list');
    const addDockBtn = document.getElementById('add-dock-item');
    const titleInput = document.getElementById('dock-title');
    const urlInput = document.getElementById('dock-url');
    const resetDockBtn = document.getElementById('reset-dock');
    const defaultShortcuts = [{ name: 'ChatGPT', url: 'https://chat.openai.com', icon: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg' }, { name: 'Gemini', url: 'https://gemini.google.com', icon: 'https://www.gstatic.com/lamda/images/gemini_favicon_f069958c85030c69fc2a.png' }];
    let dockItems = JSON.parse(localStorage.getItem('dockShortcuts')) || defaultShortcuts;

    function renderDock() {
        dockContainer.innerHTML = '';
        manageList.innerHTML = ''; // Clear settings list

        dockItems.forEach((item, index) => {
            // 1. Render Main Dock (Safe method)
            const el = document.createElement('a');
            el.className = 'dock-item';
            el.href = item.url;
            el.target = '_blank';
            el.setAttribute('title', item.name);
            const img = document.createElement('img');
            img.src = item.icon;
            img.onerror = () => { img.src = `https://www.google.com/s2/favicons?domain=${new URL(item.url).hostname}&sz=128`; };
            el.appendChild(img);
            dockContainer.appendChild(el);

            // 2. Render Settings List (CSP SAFE METHOD)
            // No innerHTML with onclick/onerror
            const li = document.createElement('li');
            li.className = 'shortcut-item';

            // Info Div
            const infoDiv = document.createElement('div');
            infoDiv.className = 'shortcut-info';
            
            const listImg = document.createElement('img');
            listImg.src = item.icon;
            listImg.onerror = () => { listImg.src = `https://www.google.com/s2/favicons?domain=${new URL(item.url).hostname}&sz=64`; };
            
            const spanName = document.createElement('span');
            spanName.innerText = item.name;

            infoDiv.appendChild(listImg);
            infoDiv.appendChild(spanName);

            // Delete Button
            const deleteBtn = document.createElement('div');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>'; // Icon is safe in innerHTML
            deleteBtn.onclick = () => {
                dockItems.splice(index, 1);
                localStorage.setItem('dockShortcuts', JSON.stringify(dockItems));
                renderDock();
            };

            li.appendChild(infoDiv);
            li.appendChild(deleteBtn);
            manageList.appendChild(li);
        });
    }

    addDockBtn.addEventListener('click', () => { const title = titleInput.value.trim(); let url = urlInput.value.trim(); if (title && url) { if (!url.startsWith('http')) url = 'https://' + url; const domain = new URL(url).hostname; const iconUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`; dockItems.push({ name: title, url: url, icon: iconUrl }); localStorage.setItem('dockShortcuts', JSON.stringify(dockItems)); renderDock(); titleInput.value = ''; urlInput.value = ''; } });
    resetDockBtn.addEventListener('click', () => { if(confirm("Reset dock?")) { dockItems = [...defaultShortcuts]; localStorage.setItem('dockShortcuts', JSON.stringify(dockItems)); renderDock(); } });
    renderDock();

    const menuBtn = document.getElementById('menu-btn'); const sidebar = document.getElementById('settings-sidebar'); const closeSettings = document.getElementById('close-settings');
    menuBtn.addEventListener('click', () => sidebar.classList.add('open')); closeSettings.addEventListener('click', () => sidebar.classList.remove('open'));
    document.addEventListener('click', (e) => { if (!sidebar.contains(e.target) && !menuBtn.contains(e.target) && !e.target.closest('input')) sidebar.classList.remove('open'); });
    document.getElementById('search-input').addEventListener('keypress', (e) => { if (e.key === 'Enter') { const q = e.target.value; if(q) { window.open(`https://www.google.com/search?q=${q}`, '_blank'); e.target.value = ''; } } });
});