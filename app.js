import { menuData, infoData } from './data.js';

let currentLang = 'zh'; // default language
let activeCategoryId = menuData[0].categoryId;

// DOM Elements
const langToggleBtn = document.getElementById('langToggle');
const langEnSpan = document.querySelector('.lang-en');
const langZhSpan = document.querySelector('.lang-zh');
const categoryList = document.getElementById('categoryList');
const contentArea = document.querySelector('.content-area');
const menuContainer = document.getElementById('menuContainer');
const infoContainer = document.getElementById('infoContainer');
const brandTitle = document.querySelector('.brand');
const footerText = document.querySelector('footer p');

// Handlers
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    updateLanguageButtons();
    updateUI();
}

langToggleBtn.addEventListener('click', toggleLanguage);

function updateLanguageButtons() {
    if (currentLang === 'en') {
        langEnSpan.classList.add('active');
        langZhSpan.classList.remove('active');
    } else {
        langEnSpan.classList.remove('active');
        langZhSpan.classList.add('active');
    }
}

function handleCategoryClick(categoryId) {
    if (activeCategoryId === categoryId) return;
    activeCategoryId = categoryId;
    
    // Smooth transition
    contentArea.classList.add('fade-out');
    
    setTimeout(() => {
        updateUI();
        contentArea.classList.remove('fade-out');
    }, 400); // Wait for transition
}

function renderCategories() {
    categoryList.innerHTML = '';
    menuData.forEach(category => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.className = `category-btn ${activeCategoryId === category.categoryId ? 'active' : ''}`;
        btn.textContent = category[currentLang];
        
        btn.onclick = () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            handleCategoryClick(category.categoryId);
        };
        
        li.appendChild(btn);
        categoryList.appendChild(li);
    });
}

function renderMenu() {
    menuContainer.innerHTML = '';
    const activeCategory = menuData.find(c => c.categoryId === activeCategoryId);
    
    if (!activeCategory) return;

    activeCategory.subcategories.forEach(sub => {
        // Subcategory Title
        const section = document.createElement('div');
        const title = document.createElement('h2');
        title.className = 'subcategory-title';
        title.textContent = sub[currentLang];
        section.appendChild(title);

        // Subcategory Items
        sub.items.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'item-card';

            const itemInfo = document.createElement('div');
            itemInfo.className = 'item-info';

            const itemName = document.createElement('span');
            itemName.className = 'item-name';
            // Show requested language primary
            itemName.textContent = item[currentLang];

            itemInfo.appendChild(itemName);
            
            // Show secondary inline subtly if English isn't currently displaying english
            if (currentLang === 'zh') {
                const itemSub = document.createElement('small');
                itemSub.style.color = "var(--text-secondary)";
                itemSub.style.display = "block";
                itemSub.textContent = item.en;
                itemInfo.appendChild(itemSub);
            }

            const itemPrice = document.createElement('span');
            itemPrice.className = 'item-price';
            itemPrice.textContent = item.price;

            itemDiv.appendChild(itemInfo);
            itemDiv.appendChild(itemPrice);

            section.appendChild(itemDiv);
        });

        menuContainer.appendChild(section);
    });
}

function renderInfoAndFooter() {
    // Brand title
    brandTitle.textContent = brandTitle.getAttribute(`data-${currentLang}`);
    
    // Footer
    footerText.textContent = footerText.getAttribute(`data-${currentLang}`);

    // Info Container (Hours)
    infoContainer.innerHTML = '';
    
    // Check if we need to show hours. Let's show them on every page at the bottom!
    ['hours', 'specials'].forEach(key => {
        const sectionData = infoData[key];
        const sectionDiv = document.createElement('div');
        sectionDiv.className = 'info-section';
        
        const title = document.createElement('h3');
        title.className = 'info-title';
        title.textContent = sectionData[currentLang];
        sectionDiv.appendChild(title);
        
        const ul = document.createElement('ul');
        ul.className = 'info-list';
        sectionData.details.forEach(detail => {
            const li = document.createElement('li');
            li.textContent = detail[currentLang];
            ul.appendChild(li);
        });
        
        sectionDiv.appendChild(ul);
        infoContainer.appendChild(sectionDiv);
    });
}

function updateUI() {
    renderCategories();
    renderMenu();
    renderInfoAndFooter();
}

// Initial render
updateLanguageButtons();
updateUI();
