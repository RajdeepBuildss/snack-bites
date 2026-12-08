(() => {
  'use strict';

  const MENU_ITEMS = [
    {
      id: 'veg-vada-pav',
      name: 'Classic Mumbai Vada Pav',
      category: 'Mumbai Snacks',
      diet: 'veg',
      price: 35,
      image: 'vada-pav.jpg',
      tag: 'Bestseller',
      desc: 'Hot spiced batata vada tucked inside soft ladi pav with dry garlic & green mint chutney.'
    },
    {
      id: 'veg-cheese-vada-pav',
      name: 'Cheese Burst Vada Pav',
      category: 'Mumbai Snacks',
      diet: 'veg',
      price: 55,
      image: 'vada-pav.jpg',
      tag: 'Cheesy',
      desc: 'Crispy golden vada layered with melted Amul cheese, butter-toasted pav & fiery chutney.'
    },
    {
      id: 'veg-butter-masala-pav',
      name: 'Amul Butter Masala Pav',
      category: 'Mumbai Snacks',
      diet: 'veg',
      price: 89,
      image: 'vada-pav.jpg',
      tag: 'Hot & Buttery',
      desc: 'Tawa-toasted pav generously slathered in spiced tomato-onion bhaji masala & fresh coriander.'
    },
    {
      id: 'veg-sabudana-vada',
      name: 'Crispy Sabudana Vada (2 pcs)',
      category: 'Mumbai Snacks',
      diet: 'veg',
      price: 69,
      image: 'loaded-nachos.jpg',
      tag: 'Homemade',
      desc: 'Crunchy golden sago & roasted peanut patties served with cool sweet-spiced curd dip.'
    },

    {
      id: 'veg-paneer-smash',
      name: 'Crispy Paneer Smash',
      category: 'Burgers',
      diet: 'veg',
      price: 159,
      image: 'cheeseburger.jpg',
      tag: 'Bestseller',
      desc: 'Herb-crusted cottage cheese patty, house mint-mayo, pickled onions & melted cheddar.'
    },
    {
      id: 'veg-aloo-tikki',
      name: 'Desi Aloo Crunch Burger',
      category: 'Burgers',
      diet: 'veg',
      price: 79,
      image: 'cheeseburger.jpg',
      tag: 'Pocket Friendly',
      desc: 'Spiced potato-pea patty, crunchy slaw, tangy tamarind-chutney mayo & soft toasted bun.'
    },
    {
      id: 'veg-mushroom-melt',
      name: 'Cheesy Mushroom & Herb Burger',
      category: 'Burgers',
      diet: 'veg',
      price: 169,
      image: 'cheeseburger.jpg',
      tag: 'Cheesy',
      desc: 'Garlic-butter sautéed mushroom patty, double mozzarella melt & caramelized onions.'
    },
    {
      id: 'nv-chicken-smash',
      name: 'Double Chicken Smash',
      category: 'Burgers',
      diet: 'nonveg',
      price: 209,
      image: 'crispy-chicken.jpg',
      tag: 'High Protein',
      desc: 'Two juicy smashed chicken patties, smoky chipotle glaze, gherkins & toasted brioche.'
    },
    {
      id: 'nv-peri-chicken-burger',
      name: 'Fiery Peri-Peri Chicken Burger',
      category: 'Burgers',
      diet: 'nonveg',
      price: 179,
      image: 'crispy-chicken.jpg',
      tag: 'Spicy',
      desc: 'Crispy fried chicken fillet tossed in fiery peri-peri dust with cooling ranch.'
    },

    {
      id: 'veg-tandoori-paneer-wrap',
      name: 'Smoky Tandoori Paneer Roll',
      category: 'Wraps & Sandwiches',
      diet: 'veg',
      price: 149,
      image: 'wrap-roll.jpg',
      tag: 'Bestseller',
      desc: 'Char-grilled paneer cubes, laccha onions, green mint chutney & warm flaky paratha.'
    },
    {
      id: 'veg-bombay-club',
      name: 'Bombay Grill Club Sandwich',
      category: 'Wraps & Sandwiches',
      diet: 'veg',
      price: 129,
      image: 'club-sandwich.jpg',
      tag: 'Triple Layer',
      desc: 'Three-tier butter-grilled sandwich stuffed with spiced potato, cucumber, tomato & cheese.'
    },
    {
      id: 'nv-chicken-tikka-wrap',
      name: 'Chicken Tikka Rumali Wrap',
      category: 'Wraps & Sandwiches',
      diet: 'nonveg',
      price: 179,
      image: 'wrap-roll.jpg',
      tag: 'Chef Special',
      desc: 'Tender tandoori chicken tikka, garlic toum, crunchy veggies & pickled chillies.'
    },
    {
      id: 'nv-chicken-club',
      name: 'Smoked Chicken Club Sandwich',
      category: 'Wraps & Sandwiches',
      diet: 'nonveg',
      price: 169,
      image: 'club-sandwich.jpg',
      tag: 'Hearty',
      desc: 'Triple-decker toasted sandwich loaded with herb-roasted chicken, egg mayo & cheddar.'
    },

    {
      id: 'veg-margherita-pizza',
      name: 'Classic Margherita Pan Pizza',
      category: 'Pizza & Tacos',
      diet: 'veg',
      price: 179,
      image: 'pan-pizza.jpg',
      tag: 'Classic',
      desc: '7-inch golden pan crust with slow-simmered tomato basil sauce & bubbling mozzarella.'
    },
    {
      id: 'veg-tandoori-paneer-pizza',
      name: 'Tandoori Paneer Pan Pizza',
      category: 'Pizza & Tacos',
      diet: 'veg',
      price: 239,
      image: 'pan-pizza.jpg',
      tag: 'Bestseller',
      desc: 'Pan-baked crust loaded with charred paneer, bell peppers, red paprika & mozzarella.'
    },
    {
      id: 'nv-peri-chicken-pizza',
      name: 'Peri-Peri Chicken Melt Pizza',
      category: 'Pizza & Tacos',
      diet: 'nonveg',
      price: 269,
      image: 'pan-pizza.jpg',
      tag: 'Crowd Hit',
      desc: 'Smoky peri-peri chicken, jalapeños, sweet corn & bubbling three-cheese blend.'
    },
    {
      id: 'veg-mexican-tacos',
      name: 'Crispy Bean & Cheese Tacos (2 pcs)',
      category: 'Pizza & Tacos',
      diet: 'veg',
      price: 139,
      image: 'tacos.jpg',
      tag: 'Crunchy',
      desc: 'Crunchy taco shells stuffed with spiced kidney beans, fresh salsa, sour cream & cheddar.'
    },
    {
      id: 'nv-chicken-tacos',
      name: 'Smoky Fajita Chicken Tacos (2 pcs)',
      category: 'Pizza & Tacos',
      diet: 'nonveg',
      price: 169,
      image: 'tacos.jpg',
      tag: 'Zesty',
      desc: 'Juicy grilled chicken strips, charred peppers, chipotle crema & fresh cilantro.'
    },

    {
      id: 'veg-tandoori-momos',
      name: 'Crispy Tandoori Veg Momos (6 pcs)',
      category: 'Momos, Wings & Sides',
      diet: 'veg',
      price: 129,
      image: 'momos.jpg',
      tag: 'Bestseller',
      desc: 'Pan-tossed spiced veggie dumplings glazed in smoky tandoori masala with fiery red dip.'
    },
    {
      id: 'nv-chicken-kurkure-momos',
      name: 'Kurkure Chicken Momos (6 pcs)',
      category: 'Momos, Wings & Sides',
      diet: 'nonveg',
      price: 159,
      image: 'momos.jpg',
      tag: 'Extra Crunchy',
      desc: 'Crunchy panko-crusted juicy chicken momos served with spicy Schezwan & mint chutney.'
    },
    {
      id: 'nv-crispy-wings',
      name: 'Crispy Fried Chicken Wings (6 pcs)',
      category: 'Momos, Wings & Sides',
      diet: 'nonveg',
      price: 199,
      image: 'chicken-wings.jpg',
      tag: 'Crispy Hit',
      desc: 'Double-dredged golden chicken wings tossed in garlic-chilli glaze with ranch dip.'
    },
    {
      id: 'veg-loaded-nachos',
      name: 'Loaded Cheddar & Jalapeño Nachos',
      category: 'Momos, Wings & Sides',
      diet: 'veg',
      price: 149,
      image: 'loaded-nachos.jpg',
      tag: 'Shareable',
      desc: 'Crisp corn tortilla chips topped with warm cheese sauce, salsa, olives & jalapeños.'
    },
    {
      id: 'veg-masala-fries',
      name: 'Crispy Masala Fries',
      category: 'Momos, Wings & Sides',
      diet: 'veg',
      price: 99,
      image: 'fries-basket.jpg',
      tag: 'Crispy',
      desc: 'Skin-on golden fries dusted with house chaat-peri masala & served with spicy dip.'
    },

    {
      id: 'veg-combo-feast',
      name: 'Pure Veg Nerul Feast Combo',
      category: 'Combos',
      diet: 'veg',
      price: 249,
      image: 'cheeseburger.jpg',
      tag: 'Save ₹50',
      desc: 'Crispy Paneer Smash + Crispy Masala Fries + Belgian Chocolate Shake.'
    },
    {
      id: 'nv-combo-feast',
      name: 'Chicken Crunch Combo',
      category: 'Combos',
      diet: 'nonveg',
      price: 299,
      image: 'crispy-chicken.jpg',
      tag: 'Save ₹65',
      desc: 'Fiery Peri-Peri Chicken Burger + Masala Fries + Classic Cold Coffee.'
    },

    {
      id: 'veg-choco-shake',
      name: 'Belgian Chocolate Shake',
      category: 'Shakes & Coolers',
      diet: 'veg',
      price: 119,
      image: 'milkshake.jpg',
      tag: 'Bestseller',
      desc: 'Thick chocolate ice cream blended with rich dark cocoa & choco-chip drizzle.'
    },
    {
      id: 'veg-oreo-shake',
      name: 'Oreo Crunch Thick Shake',
      category: 'Shakes & Coolers',
      diet: 'veg',
      price: 129,
      image: 'milkshake.jpg',
      tag: 'Creamy',
      desc: 'Crushed Oreo cookies spun with vanilla bean ice cream & chocolate swirl.'
    },
    {
      id: 'veg-mango-shake',
      name: 'Alphonso Mango Shake',
      category: 'Shakes & Coolers',
      diet: 'veg',
      price: 129,
      image: 'milkshake.jpg',
      tag: 'Local Hit',
      desc: 'Creamy Ratnagiri Alphonso mango pulp whipped with chilled milk & ice cream.'
    },
    {
      id: 'veg-kesar-rose-shake',
      name: 'Kesar Pista & Rose Shake',
      category: 'Shakes & Coolers',
      diet: 'veg',
      price: 139,
      image: 'milkshake.jpg',
      tag: 'Homemade',
      desc: 'Fragrant saffron-pistachio milk blended with cool rose syrup & crushed nuts.'
    },
    {
      id: 'veg-cold-coffee',
      name: 'Classic Cafe Cold Coffee',
      category: 'Shakes & Coolers',
      diet: 'veg',
      price: 99,
      image: 'iced-coffee.jpg',
      tag: 'Chilled',
      desc: 'Slow-whipped espresso, chilled milk, ice & a dusting of cocoa powder.'
    }
  ];

  const CATEGORIES = [
    'All',
    'Mumbai Snacks',
    'Burgers',
    'Wraps & Sandwiches',
    'Pizza & Tacos',
    'Momos, Wings & Sides',
    'Combos',
    'Shakes & Coolers'
  ];

  const PROMO_CODE = 'SNACK10';
  const PROMO_MIN_SUBTOTAL = 299;
  const GST_RATE = 0.05;

  const state = {
    viewMode: 'photos', // 'photos' (unique images, zero repeats) | 'full' (entire 30-item text menu)
    category: 'All',
    diet: 'all', // 'all' | 'veg' | 'nonveg'
    search: '',
    promoApplied: false,
    cart: loadCart()
  };

  function loadCart() {
    try {
      const saved = localStorage.getItem('snack_bites_cart');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('snack_bites_cart', JSON.stringify(state.cart));
    } catch {
    }
  }

  const el = {
    brandLogo: document.getElementById('brand-logo'),
    menuViewSwitch: document.getElementById('menu-view-switch'),
    categoryTabs: document.getElementById('category-tabs'),
    dietFilters: document.getElementById('diet-filters'),
    headerVegToggle: document.getElementById('header-veg-toggle'),
    searchInput: document.getElementById('menu-search'),
    menuMeta: document.getElementById('menu-meta'),
    menuGrid: document.getElementById('menu-grid'),
    combosPreview: document.getElementById('combos-preview'),
    jumpToCombosBtn: document.getElementById('jump-to-combos-btn'),

    floatingBagBar: document.getElementById('floating-bag-bar'),
    floatingBagCount: document.getElementById('floating-bag-count'),
    floatingBagTotal: document.getElementById('floating-bag-total'),
    floatingBagBtn: document.getElementById('floating-bag-btn'),

    cartOpenBtn: document.getElementById('cart-open-btn'),
    cartCloseBtn: document.getElementById('cart-close-btn'),
    cartBackdrop: document.getElementById('cart-backdrop'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartCount: document.getElementById('cart-count'),
    cartDrawerSub: document.getElementById('cart-drawer-sub'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartFooter: document.getElementById('cart-footer'),

    promoInput: document.getElementById('promo-input'),
    applyPromoBtn: document.getElementById('apply-promo-btn'),
    promoFeedback: document.getElementById('promo-feedback'),
    orderNotes: document.getElementById('order-notes'),

    billSubtotal: document.getElementById('bill-subtotal'),
    billDiscountRow: document.getElementById('bill-discount-row'),
    billDiscount: document.getElementById('bill-discount'),
    billTax: document.getElementById('bill-tax'),
    billTotal: document.getElementById('bill-total'),
    ctaTotal: document.getElementById('cta-total'),

    clearCartBtn: document.getElementById('clear-cart-btn'),
    placeOrderBtn: document.getElementById('place-order-btn'),

    orderModal: document.getElementById('order-modal'),
    orderToken: document.getElementById('order-token'),
    orderSummaryText: document.getElementById('order-summary-text'),
    closeModalBtn: document.getElementById('close-modal-btn'),

    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNav: document.getElementById('mobile-nav'),
    toastContainer: document.getElementById('toast-container'),
    yearSpan: document.getElementById('year-span')
  };

  function playIntroPizzaCurtain() {
    const curtain = document.getElementById('intro-pizza-curtain');
    const bloom = document.getElementById('intro-color-bloom');
    const wheel = document.getElementById('intro-pizza-wheel');
    const wedges = document.querySelectorAll('.pizza-wedge');
    const visualEls = document.querySelectorAll(
      '.top-marquee, #site-header, .parallax-floater, .hero-pill, .hero-cta-row, .hero-stats'
    );
    const textEls = document.querySelectorAll('.hero-title, .hero-subtitle');

    if (!curtain || !wheel || !wedges.length) return;

    if (typeof gsap === 'undefined') {
      curtain.style.display = 'none';
      return;
    }

    gsap.set(visualEls, { autoAlpha: 0, y: 24, scale: 0.96 });
    gsap.set(textEls, { autoAlpha: 0, y: 26 });

    const tl = gsap.timeline({
      onComplete: () => {
        curtain.style.display = 'none';
      }
    });

    tl.fromTo(
      wheel,
      { scale: 0.86, rotation: 0 },
      {
        scale: 1,
        rotation: 360,
        duration: 1.3,
        ease: 'power2.inOut'
      }
    );

    if (bloom) {
      tl.fromTo(
        bloom,
        { scale: 0.12, opacity: 0 },
        {
          scale: 2.2,
          opacity: 1,
          duration: 1.55,
          ease: 'power2.out'
        },
        1.25
      );
    }

    const anglesDeg = [-67.5, -22.5, 22.5, 67.5, 112.5, 157.5, 202.5, 247.5];
    wedges.forEach((wedge, idx) => {
      const rad = (anglesDeg[idx] * Math.PI) / 180;
      const distX = `${Math.round(Math.cos(rad) * 115)}vw`;
      const distY = `${Math.round(Math.sin(rad) * 115)}vh`;
      tl.to(
        wedge,
        {
          x: distX,
          y: distY,
          rotation: idx % 2 === 0 ? 32 : -32,
          scale: 1.15,
          opacity: 0,
          duration: 1.25,
          ease: 'power2.inOut'
        },
        1.3
      );
    });

    tl.to(
      curtain,
      {
        backgroundColor: '#F6EAD7',
        duration: 0.75,
        ease: 'power2.inOut'
      },
      1.55
    )
      .to(
        curtain,
        {
          autoAlpha: 0,
          duration: 0.25,
          ease: 'none',
          onComplete: () => {
            curtain.style.display = 'none';
          }
        },
        2.35
      )
      .to(
        visualEls,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power2.out',
          clearProps: 'transform'
        },
        2.55
      )
      .to(
        textEls,
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.18,
          ease: 'power3.out',
          clearProps: 'transform'
        },
        3.05
      );
  }

  function formatINR(amount) {
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  }

  function createDietIcon(diet) {
    const wrapper = document.createElement('span');
    wrapper.className = `diet-icon ${diet === 'veg' ? 'diet-veg' : 'diet-nonveg'}`;
    wrapper.title = diet === 'veg' ? 'Pure Veg' : 'Non-Veg';
    wrapper.setAttribute('aria-label', diet === 'veg' ? 'Pure Veg' : 'Non-Veg');
    const inner = document.createElement('span');
    wrapper.appendChild(inner);
    return wrapper;
  }

  function createEmptyBagSvg() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '28');
    svg.setAttribute('height', '28');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    const p1 = document.createElementNS(svgNS, 'path');
    p1.setAttribute('d', 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z');
    const p2 = document.createElementNS(svgNS, 'path');
    p2.setAttribute('d', 'M3 6h18');
    const p3 = document.createElementNS(svgNS, 'path');
    p3.setAttribute('d', 'M16 10a4 4 0 0 1-8 0');

    svg.append(p1, p2, p3);
    return svg;
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2400);
  }

  function getFilteredItems() {
    const query = state.search.trim().toLowerCase();
    const seenImages = new Set();

    return MENU_ITEMS.filter((item) => {
      const matchCat = state.category === 'All' || item.category === state.category;
      const matchDiet = state.diet === 'all' || item.diet === state.diet;
      const matchSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      if (!matchCat || !matchDiet || !matchSearch) return false;

      if (state.viewMode === 'photos') {
        if (seenImages.has(item.image)) return false;
        seenImages.add(item.image);
      }

      return true;
    });
  }

  function renderCategoryTabs() {
    const frag = document.createDocumentFragment();
    const glider = document.createElement('span');
    glider.className = 'tab-glider';
    glider.setAttribute('aria-hidden', 'true');
    frag.appendChild(glider);

    CATEGORIES.forEach((cat) => {
      const count = cat === 'All'
        ? MENU_ITEMS.length
        : MENU_ITEMS.filter((m) => m.category === cat).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cat-tab${state.category === cat ? ' active' : ''}`;
      btn.dataset.category = cat;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(state.category === cat));
      btn.textContent = `${cat} (${count})`;
      frag.appendChild(btn);
    });
    el.categoryTabs.replaceChildren(frag);
    positionTabGlider(false);
  }

  function positionTabGlider(animate = true) {
    const glider = el.categoryTabs.querySelector('.tab-glider');
    const activeBtn = el.categoryTabs.querySelector('.cat-tab.active');
    if (!glider || !activeBtn) return;

    const props = {
      x: activeBtn.offsetLeft,
      y: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight
    };

    if (typeof gsap === 'undefined' || !animate) {
      if (typeof gsap !== 'undefined') {
        gsap.set(glider, props);
      } else {
        glider.style.transform = `translate(${props.x}px, ${props.y}px)`;
        glider.style.width = `${props.width}px`;
        glider.style.height = `${props.height}px`;
      }
      return;
    }

    gsap.to(glider, {
      ...props,
      duration: 0.45,
      ease: 'back.out(1.25)'
    });
  }

  function createActionControl(item) {
    const qty = state.cart[item.id] || 0;
    if (qty === 0) {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'add-btn';
      addBtn.dataset.action = 'add';
      addBtn.dataset.id = item.id;
      addBtn.textContent = '+ Add';
      return addBtn;
    }

    const stepper = document.createElement('div');
    stepper.className = 'qty-stepper';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.dataset.action = 'dec';
    decBtn.dataset.id = item.id;
    decBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
    decBtn.textContent = '−';

    const countSpan = document.createElement('span');
    countSpan.textContent = String(qty);

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.dataset.action = 'inc';
    incBtn.dataset.id = item.id;
    incBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
    incBtn.textContent = '+';

    stepper.append(decBtn, countSpan, incBtn);
    return stepper;
  }

  function renderMenu() {
    const items = getFilteredItems();

    const dietLabel =
      state.diet === 'veg' ? 'Pure Veg' : state.diet === 'nonveg' ? 'Non-Veg' : 'Veg & Non-Veg';
    const modeLabel = state.viewMode === 'full' ? 'Full Menu Price List' : 'Photo Highlights (Unique Dishes)';
    el.menuMeta.textContent = `${modeLabel} — Showing ${items.length} ${dietLabel} ${items.length === 1 ? 'dish' : 'dishes'} in ${state.category}`;

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';

      const heading = document.createElement('h3');
      heading.textContent = 'No dishes matched your filter';

      const para = document.createElement('p');
      para.textContent = 'Try clearing your search or switching back to All categories.';

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn-secondary btn-sm';
      resetBtn.textContent = 'Reset Filters';
      resetBtn.addEventListener('click', () => {
        state.category = 'All';
        state.diet = 'all';
        state.search = '';
        el.searchInput.value = '';
        syncDietUI();
        renderCategoryTabs();
        renderMenu();
      });

      empty.append(heading, para, resetBtn);
      el.menuGrid.className = 'menu-grid';
      el.menuGrid.replaceChildren(empty);
      return;
    }

    if (state.viewMode === 'full') {
      el.menuGrid.className = 'full-menu-board';
      const frag = document.createDocumentFragment();
      const activeCategories = CATEGORIES.filter((c) => c !== 'All');

      activeCategories.forEach((cat) => {
        const catItems = items.filter((item) => item.category === cat);
        if (catItems.length === 0) return;

        const section = document.createElement('section');
        section.className = 'full-menu-category';

        const header = document.createElement('div');
        header.className = 'full-menu-cat-header';
        const h3 = document.createElement('h3');
        h3.textContent = cat;
        const countBadge = document.createElement('span');
        countBadge.className = 'full-menu-cat-count';
        countBadge.textContent = `${catItems.length} ${catItems.length === 1 ? 'item' : 'items'}`;
        header.append(h3, countBadge);

        const list = document.createElement('ul');
        list.className = 'full-menu-list';

        catItems.forEach((item) => {
          const li = document.createElement('li');
          li.className = 'full-menu-row';

          const info = document.createElement('div');
          info.className = 'full-menu-info';

          const titleLine = document.createElement('div');
          titleLine.className = 'full-menu-title-line';
          const strong = document.createElement('strong');
          strong.textContent = item.name;
          titleLine.append(createDietIcon(item.diet), strong);

          const desc = document.createElement('p');
          desc.className = 'full-menu-desc';
          desc.textContent = item.desc;

          info.append(titleLine, desc);

          const right = document.createElement('div');
          right.className = 'full-menu-right';
          const price = document.createElement('span');
          price.className = 'full-menu-price';
          price.textContent = formatINR(item.price);

          right.append(price, createActionControl(item));
          li.append(info, right);
          list.appendChild(li);
        });

        section.append(header, list);
        frag.appendChild(section);
      });

      el.menuGrid.replaceChildren(frag);
      return;
    }

    el.menuGrid.className = 'menu-grid';
    const frag = document.createDocumentFragment();
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'snack-card';

      const sheen = document.createElement('span');
      sheen.className = 'card-sheen';
      sheen.setAttribute('aria-hidden', 'true');
      card.appendChild(sheen);

            const stage = document.createElement('div');
      stage.className = 'snack-card-stage';

      const aura = document.createElement('div');
      aura.className = 'card-aura';
      aura.setAttribute('aria-hidden', 'true');
      stage.appendChild(aura);

      const satSvgs = [
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z" fill="#F4B942" stroke="#1B2A21" stroke-width="1.6"/></svg>',
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 18C6 10 12 6 19 6C19 13 15 19 6 18Z" fill="#4A7C59" stroke="#1B2A21" stroke-width="1.6"/></svg>',
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7" fill="#E06D3B" stroke="#1B2A21" stroke-width="1.6"/></svg>',
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="6" y="6" width="12" height="12" rx="4" fill="#F4B942" stroke="#1B2A21" stroke-width="1.6"/></svg>'
      ];
      satSvgs.forEach((markup, idx) => {
        const sat = document.createElement('span');
        sat.className = `card-satellite-decor sat-${idx + 1}`;
        sat.setAttribute('aria-hidden', 'true');
        sat.innerHTML = markup;
        stage.appendChild(sat);
      });

      const heroMedia = document.createElement('div');
      heroMedia.className = 'card-hero-media';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name;
      img.loading = 'lazy';
      heroMedia.appendChild(img);
      stage.appendChild(heroMedia);

            const pillRow = document.createElement('div');
      pillRow.className = 'card-pill-row';

      const tagPill = document.createElement('span');
      tagPill.className = `pill-tag ${item.tag === 'Bestseller' ? 'pill-honey' : 'pill-sage'}`;
      tagPill.textContent = item.tag;
      pillRow.append(tagPill, createDietIcon(item.diet));

      const body = document.createElement('div');
      body.className = 'card-body';

      const title = document.createElement('h3');
      title.className = 'card-title';
      title.textContent = item.name;

      const desc = document.createElement('p');
      desc.className = 'card-desc';
      desc.textContent = item.desc;

      body.append(title, desc);

      const footer = document.createElement('div');
      footer.className = 'card-footer';

      const price = document.createElement('span');
      price.className = 'card-price';
      price.textContent = formatINR(item.price);

      footer.append(price, createActionControl(item));
      card.append(stage, pillRow, body, footer);
      frag.appendChild(card);
    });

    el.menuGrid.replaceChildren(frag);
    animateSnackCardBatch();
  }

  function animateSnackCardBatch() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    ScrollTrigger.batch('.snack-card', {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.fromTo(
          batch,
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform'
          }
        )
    });
  }

  function renderCombosPreview() {
    const combos = MENU_ITEMS.filter((item) => item.category === 'Combos');
    const frag = document.createDocumentFragment();

    combos.forEach((combo) => {
      const card = document.createElement('div');
      card.className = 'combo-mini-card';

      const top = document.createElement('div');
      top.className = 'combo-mini-top';

      const img = document.createElement('img');
      img.className = 'combo-mini-img';
      img.src = combo.image;
      img.alt = combo.name;

      top.append(img, createDietIcon(combo.diet));

      const title = document.createElement('h3');
      title.textContent = combo.name;

      const desc = document.createElement('p');
      desc.textContent = combo.desc;

      const footer = document.createElement('div');
      footer.className = 'combo-mini-footer';

      const price = document.createElement('span');
      price.className = 'combo-mini-price';
      price.textContent = formatINR(combo.price);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary btn-sm';
      btn.textContent = '+ Add Combo';
      btn.addEventListener('click', (e) => {
        flyToBagAnimation(e.currentTarget, combo);
        updateCartQty(combo.id, 1);
      });

      footer.append(price, btn);
      card.append(top, title, desc, footer);
      frag.appendChild(card);
    });

    el.combosPreview.replaceChildren(frag);
  }

  function flyToBagAnimation(sourceEl, item) {
    if (typeof gsap === 'undefined' || !sourceEl || !el.cartOpenBtn || !item) return;

    const startRect = sourceEl.getBoundingClientRect();
    const endRect = el.cartOpenBtn.getBoundingClientRect();

    const orb = document.createElement('img');
    orb.className = 'flying-food-orb';
    orb.src = item.image;
    orb.alt = '';
    orb.style.left = `${startRect.left + startRect.width / 2 - 23}px`;
    orb.style.top = `${startRect.top + startRect.height / 2 - 23}px`;
    document.body.appendChild(orb);

    const deltaX = endRect.left + endRect.width / 2 - (startRect.left + startRect.width / 2);
    const deltaY = endRect.top + endRect.height / 2 - (startRect.top + startRect.height / 2);

    const tl = gsap.timeline({
      onComplete: () => {
        orb.remove();
        gsap.fromTo(
          el.cartOpenBtn,
          { scale: 1 },
          { scale: 1.14, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }
        );
        if (el.cartCount) {
          gsap.fromTo(
            el.cartCount,
            { scale: 0.7 },
            { scale: 1, duration: 0.5, ease: 'elastic.out(1.2, 0.45)' }
          );
        }
      }
    });

    tl.to(orb, {
      x: deltaX,
      duration: 0.68,
      ease: 'power2.inOut'
    })
      .to(
        orb,
        {
          y: -65,
          scale: 1.15,
          duration: 0.28,
          ease: 'power2.out'
        },
        0
      )
      .to(
        orb,
        {
          y: deltaY,
          scale: 0.35,
          opacity: 0.7,
          duration: 0.4,
          ease: 'power2.in'
        },
        0.28
      );
  }

  function updateCartQty(itemId, delta) {
    const current = state.cart[itemId] || 0;
    const next = current + delta;
    const item = MENU_ITEMS.find((m) => m.id === itemId);

    if (next <= 0) {
      delete state.cart[itemId];
    } else {
      state.cart[itemId] = next;
      if (current === 0 && delta > 0 && item) {
        showToast(`Added ${item.name} to bag`);
      }
    }

    saveCart();
    renderMenu();
    renderCart();
  }

  function calculateBill() {
    let subtotal = 0;
    let totalItems = 0;

    Object.entries(state.cart).forEach(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (item) {
        subtotal += item.price * qty;
        totalItems += qty;
      }
    });

    const discountEligible = state.promoApplied && subtotal >= PROMO_MIN_SUBTOTAL;
    const discount = discountEligible ? Math.round(subtotal * 0.1) : 0;
    const taxable = Math.max(0, subtotal - discount);
    const tax = Math.round(taxable * GST_RATE);
    const grandTotal = taxable + tax;

    return { subtotal, totalItems, discountEligible, discount, tax, grandTotal };
  }

  function renderCart() {
    const entries = Object.entries(state.cart).filter(([, qty]) => qty > 0);
    const { subtotal, totalItems, discountEligible, discount, tax, grandTotal } = calculateBill();

    el.cartCount.textContent = String(totalItems);
    el.cartDrawerSub.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'} selected`;

    if (totalItems > 0) {
      el.floatingBagBar.hidden = false;
      el.floatingBagCount.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'} in bag`;
      el.floatingBagTotal.textContent = `${formatINR(grandTotal)} incl. GST`;
    } else {
      el.floatingBagBar.hidden = true;
    }

    if (entries.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'cart-empty';

      const iconWrap = document.createElement('div');
      iconWrap.className = 'cart-empty-icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.appendChild(createEmptyBagSvg());

      const heading = document.createElement('h3');
      heading.textContent = 'Your bag is empty';

      const p = document.createElement('p');
      p.textContent = 'Add crispy vada pav, burgers, momos, or thick shakes from the menu.';

      empty.append(iconWrap, heading, p);
      el.cartItemsContainer.replaceChildren(empty);
      el.cartFooter.hidden = true;
      return;
    }

    el.cartFooter.hidden = false;
    const frag = document.createDocumentFragment();

    entries.forEach(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (!item) return;

      const row = document.createElement('div');
      row.className = 'cart-item';

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const thumb = document.createElement('img');
      thumb.className = 'cart-item-thumb';
      thumb.src = item.image;
      thumb.alt = item.name;

      const textWrap = document.createElement('div');
      const titleRow = document.createElement('div');
      titleRow.className = 'cart-item-title-row';
      const title = document.createElement('h4');
      title.textContent = item.name;
      titleRow.append(createDietIcon(item.diet), title);

      const price = document.createElement('span');
      price.className = 'cart-item-price';
      price.textContent = `${formatINR(item.price)} × ${qty} = ${formatINR(item.price * qty)}`;

      textWrap.append(titleRow, price);
      info.append(thumb, textWrap);

      const controls = document.createElement('div');
      controls.className = 'cart-item-controls';

      const stepper = document.createElement('div');
      stepper.className = 'qty-stepper';

      const dec = document.createElement('button');
      dec.type = 'button';
      dec.textContent = '−';
      dec.setAttribute('aria-label', `Remove one ${item.name}`);
      dec.addEventListener('click', () => updateCartQty(item.id, -1));

      const count = document.createElement('span');
      count.textContent = String(qty);

      const inc = document.createElement('button');
      inc.type = 'button';
      inc.textContent = '+';
      inc.setAttribute('aria-label', `Add one ${item.name}`);
      inc.addEventListener('click', () => updateCartQty(item.id, 1));

      stepper.append(dec, count, inc);
      controls.appendChild(stepper);

      row.append(info, controls);
      frag.appendChild(row);
    });

    el.cartItemsContainer.replaceChildren(frag);

    el.billSubtotal.textContent = formatINR(subtotal);
    el.billDiscountRow.hidden = !discountEligible;
    el.billDiscount.textContent = `-${formatINR(discount)}`;
    el.billTax.textContent = formatINR(tax);
    el.billTotal.textContent = formatINR(grandTotal);
    el.ctaTotal.textContent = formatINR(grandTotal);

    if (state.promoApplied && subtotal < PROMO_MIN_SUBTOTAL) {
      el.promoFeedback.textContent = `Add ${formatINR(PROMO_MIN_SUBTOTAL - subtotal)} more to unlock 10% off with ${PROMO_CODE}.`;
      el.promoFeedback.className = 'promo-feedback error';
    } else if (discountEligible) {
      el.promoFeedback.textContent = `Code ${PROMO_CODE} applied! You saved ${formatINR(discount)}.`;
      el.promoFeedback.className = 'promo-feedback success';
    }
  }

  function syncDietUI() {
    el.dietFilters.querySelectorAll('.diet-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.diet === state.diet);
    });
    el.headerVegToggle.setAttribute('aria-pressed', String(state.diet === 'veg'));
  }

  function openCart() {
    el.cartBackdrop.hidden = false;
    el.cartDrawer.classList.add('open');
    el.cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    el.cartDrawer.classList.remove('open');
    el.cartDrawer.setAttribute('aria-hidden', 'true');
    el.cartBackdrop.hidden = true;
  }

  function bindEvents() {
    el.brandLogo.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.reload();
    });

    el.menuViewSwitch.addEventListener('click', (e) => {
      const btn = e.target.closest('.view-btn');
      if (!btn) return;
      state.viewMode = btn.dataset.view;
      el.menuViewSwitch.querySelectorAll('.view-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.view === state.viewMode);
      });
      renderMenu();
    });

    el.categoryTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-tab');
      if (!btn) return;
      state.category = btn.dataset.category;
      el.categoryTabs.querySelectorAll('.cat-tab').forEach((tab) => {
        const isActive = tab.dataset.category === state.category;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });
      positionTabGlider(true);

      if (typeof Flip !== 'undefined' && state.viewMode === 'photos') {
        const prevCards = Flip.getState('.snack-card');
        renderMenu();
        Flip.from(prevCards, {
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.03,
          absolute: false
        });
      } else {
        renderMenu();
      }
    });

    window.addEventListener('resize', () => positionTabGlider(false));

    el.dietFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.diet-pill');
      if (!btn) return;
      state.diet = btn.dataset.diet;
      syncDietUI();
      renderMenu();
    });

    el.headerVegToggle.addEventListener('click', () => {
      state.diet = state.diet === 'veg' ? 'all' : 'veg';
      syncDietUI();
      renderMenu();
      showToast(state.diet === 'veg' ? 'Showing Pure Veg dishes only' : 'Showing Veg & Non-Veg dishes');
    });

    el.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderMenu();
    });

    el.menuGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'add') {
        const item = MENU_ITEMS.find((m) => m.id === id);
        flyToBagAnimation(btn, item);
        updateCartQty(id, 1);
      }
      if (action === 'inc') updateCartQty(id, 1);
      if (action === 'dec') updateCartQty(id, -1);
    });

    let activeTiltCard = null;
    el.menuGrid.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.snack-card');
      if (!card || typeof gsap === 'undefined') return;
      if (activeTiltCard && activeTiltCard !== card) {
        gsap.to(activeTiltCard, { rotateX: 0, rotateY: 0, duration: 0.4, ease: 'power3.out' });
      }
      activeTiltCard = card;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((y / rect.height) - 0.5) * -10;
      gsap.to(card, {
        rotateX,
        rotateY,
        transformPerspective: 900,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    el.menuGrid.addEventListener('mouseleave', () => {
      if (activeTiltCard && typeof gsap !== 'undefined') {
        gsap.to(activeTiltCard, { rotateX: 0, rotateY: 0, duration: 0.45, ease: 'power3.out' });
        activeTiltCard = null;
      }
    });

    el.jumpToCombosBtn.addEventListener('click', () => {
      state.category = 'Combos';
      renderCategoryTabs();
      renderMenu();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });

    el.cartOpenBtn.addEventListener('click', openCart);
    el.floatingBagBtn.addEventListener('click', openCart);
    el.cartCloseBtn.addEventListener('click', closeCart);
    el.cartBackdrop.addEventListener('click', closeCart);

    el.applyPromoBtn.addEventListener('click', () => {
      const code = el.promoInput.value.trim().toUpperCase();
      if (code === PROMO_CODE) {
        state.promoApplied = true;
        renderCart();
      } else {
        state.promoApplied = false;
        el.promoFeedback.textContent = `Invalid code. Try ${PROMO_CODE} on orders above ₹${PROMO_MIN_SUBTOTAL}.`;
        el.promoFeedback.className = 'promo-feedback error';
        renderCart();
      }
    });

    el.clearCartBtn.addEventListener('click', () => {
      state.cart = {};
      state.promoApplied = false;
      el.promoInput.value = '';
      el.promoFeedback.textContent = '';
      saveCart();
      renderMenu();
      renderCart();
      showToast('Bag cleared');
    });

    el.placeOrderBtn.addEventListener('click', () => {
      const { totalItems, grandTotal } = calculateBill();
      if (totalItems === 0) return;

      const token = `#SB-${Math.floor(100 + Math.random() * 900)}`;
      const notes = el.orderNotes.value.trim();

      el.orderToken.textContent = token;
      el.orderSummaryText.textContent = `${totalItems} fresh ${totalItems === 1 ? 'item' : 'items'} totalling ${formatINR(grandTotal)} will be freshly prepared at Sunita's Kitchen.${notes ? ` Note: "${notes}"` : ''}`;

      state.cart = {};
      state.promoApplied = false;
      el.promoInput.value = '';
      el.orderNotes.value = '';
      el.promoFeedback.textContent = '';
      saveCart();
      renderMenu();
      renderCart();
      closeCart();
      el.orderModal.hidden = false;
    });

    el.closeModalBtn.addEventListener('click', () => {
      el.orderModal.hidden = true;
    });

    el.mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !el.mobileNav.hidden;
      el.mobileNav.hidden = isOpen;
      el.mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    el.mobileNav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        el.mobileNav.hidden = true;
        el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        el.orderModal.hidden = true;
        if (!el.mobileNav.hidden) {
          el.mobileNav.hidden = true;
          el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  function initAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);
    if (typeof Flip !== 'undefined') gsap.registerPlugin(Flip);

    if (typeof Lenis !== 'undefined') {
      const lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.8
      });

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    const header = document.getElementById('site-header');
    if (header) {
      ScrollTrigger.create({
        start: 120,
        onEnter: () => header.classList.add('is-scrolled'),
        onLeaveBack: () => header.classList.remove('is-scrolled')
      });
    }

    const storyWrapper = document.getElementById('main-story-wrapper');

    if (storyWrapper) {
      const hiddenBlocks = gsap.utils.toArray('#menu-meta, #menu-grid');
      hiddenBlocks.forEach((block) => {
        gsap.set(block, { autoAlpha: 0, y: 24 });
        gsap.to(block, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 68%',
            toggleActions: 'play none none reverse'
          }
        });
      });

      gsap.utils.toArray('[data-branch]').forEach((branch) => {
        const dir = branch.dataset.branch;
        const startX = dir === 'left' ? 32 : -32;
        const origin = dir === 'left' ? 'right center' : 'left center';

        gsap.set(branch, {
          autoAlpha: 0,
          x: startX,
          scale: 0.94,
          transformOrigin: origin
        });

        gsap.to(branch, {
          autoAlpha: 1,
          x: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: branch,
            start: 'top 68%',
            toggleActions: 'play none none reverse'
          }
        });
      });
    }

    const marqueeTracks = gsap.utils.toArray('.marquee-track');
    if (marqueeTracks.length) {
      const marqueeTween = gsap.to(marqueeTracks, {
        xPercent: -50,
        repeat: -1,
        duration: 24,
        ease: 'none'
      });

      ScrollTrigger.create({
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const speedBoost = gsap.utils.clamp(-3.5, 3.5, velocity / 350);
          gsap.to(marqueeTween, {
            timeScale: 1 + Math.abs(speedBoost),
            duration: 0.3,
            overwrite: true
          });
          gsap.to(marqueeTracks, {
            skewX: gsap.utils.clamp(-6, 6, velocity / 400),
            duration: 0.3,
            overwrite: 'auto'
          });
        }
      });
    }

    gsap.utils.toArray('.editorial-parallax-img').forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.editorial-photo-frame') || img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.utils.toArray('[data-parallax-speed]').forEach((item) => {
        const speed = parseFloat(item.dataset.parallaxSpeed || '0');
        gsap.to(item, {
          y: speed,
          rotation: speed * 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      });

      const zoomPin = document.getElementById('zoom-showcase-pin');
      const zoomFrame = document.getElementById('zoom-frame');
      if (zoomPin && zoomFrame) {
        const zoomTl = gsap.timeline({
          scrollTrigger: {
            trigger: zoomPin,
            start: 'top 90%',
            end: 'center center',
            scrub: 0.85
          }
        });

        zoomTl
          .fromTo(
            zoomFrame,
            {
              scale: 0.88,
              y: 48,
              borderRadius: '44px'
            },
            {
              scale: 1,
              y: 0,
              borderRadius: '32px',
              duration: 1,
              ease: 'power2.out'
            }
          )
          .fromTo(
            '#zoom-frame img',
            { scale: 1 },
            { scale: 1.07, duration: 1, ease: 'power2.out' },
            0
          )
          .fromTo(
            '.zoom-exterior-sticker',
            { opacity: 0, scale: 0.75, y: 24 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              stagger: 0.1,
              duration: 0.65,
              ease: 'power3.out'
            },
            0.25
          );
      }
    });
  }

  function init() {
    el.yearSpan.textContent = String(new Date().getFullYear());
    renderCategoryTabs();
    renderMenu();
    renderCombosPreview();
    renderCart();
    bindEvents();
    initAnimations();
    playIntroPizzaCurtain();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
