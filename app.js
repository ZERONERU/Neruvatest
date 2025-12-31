// NeruvaCloud – Zryoon Static Site App
// Pure JavaScript – No Node.js Required

(function() {
  // Data: All 8 Product Categories
  const categories = [
    {
      id: 'mc-java',
      icon: '📦',
      name: 'Hosting Minecraft Java',
      desc: 'High-performance Minecraft Bedrock hosting by NeruvaCloud – Zryoon. Powered by AMD EPYC Shared Rome, NVMe SSD, low latency, 24/7 online.',
      badge: 'Best Seller',
      disabled: true,
      packages: [
        { name: '1GB RAM', spec: '1GB • 1 Core • 5GB NVMe • AMD EPYC Rome • Cocok pemula', price: 'Rp12.000' },
        { name: '2GB RAM', spec: '2GB • 1 Core • 10GB NVMe • AMD EPYC Rome • Casual SMP', price: 'Rp24.000' },
        { name: '3GB RAM', spec: '3GB • 2 Core • 20GB NVMe • AMD EPYC Rome • Small SMP', price: 'Rp36.000' },
        { name: '4GB RAM', spec: '4GB • 2 Core • 30GB NVMe • AMD EPYC Rome • Stabil & ringan', price: 'Rp48.000' },
        { name: '5GB RAM', spec: '5GB • 3 Core • 40GB NVMe • AMD EPYC Rome • Medium SMP', price: 'Rp60.000' },
        { name: '6GB RAM', spec: '6GB • 3 Core • 50GB NVMe • AMD EPYC Rome • Player ramai', price: 'Rp72.000' },
        { name: '7GB RAM', spec: '7GB • 4 Core • 55GB NVMe • AMD EPYC Rome • Plugin aktif', price: 'Rp84.000' },
        { name: '8GB RAM', spec: '8GB • 4 Core • 60GB NVMe • AMD EPYC Rome • Server besar', price: 'Rp96.000' },
        { name: '9GB RAM', spec: '9GB • 4 Core • 70GB NVMe • AMD EPYC Rome • Stabil tinggi', price: 'Rp108.000' },
        { name: '10GB RAM', spec: '10GB • 4 Core • 80GB NVMe • AMD EPYC Rome • Komunitas besar', price: 'Rp120.000' },
        { name: '11GB RAM', spec: '11GB • 5 Core • 90GB NVMe • AMD EPYC Rome • Heavy load', price: 'Rp132.000' },
        { name: '12GB RAM', spec: '12GB • 5 Core • 100GB NVMe • AMD EPYC Rome • Premium SMP', price: 'Rp144.000' },
        { name: '13GB RAM', spec: '13GB • 5 Core • 105GB NVMe • AMD EPYC Rome • High traffic', price: 'Rp156.000' },
        { name: '14GB RAM', spec: '14GB • 5 Core • 110GB NVMe • AMD EPYC Rome • Enterprise', price: 'Rp168.000' },
        { name: '15GB RAM', spec: '15GB • 6 Core • 115GB NVMe • AMD EPYC Rome • Extreme load', price: 'Rp180.000' },
        { name: '16GB RAM', spec: '16GB • 6 Core • 120GB NVMe • AMD EPYC Rome • Ultra performance', price: 'Rp192.000' }
      ]
    },
    {
      id: 'mc-bedrock',
      icon: '📦',
      name: 'Hosting Minecraft Bedrock',
      desc: 'High-performance Minecraft Bedrock hosting by NeruvaCloud – Zryoon. Powered by AMD EPYC Shared Rome, NVMe SSD, low latency, 24/7 online.',
      badge: 'Best Seller',
      packages: [
        { name: '1GB RAM', spec: '1GB • 1 Core • 5GB NVMe • Cocok pemula', price: 'Rp8.500' },
        { name: '2GB RAM', spec: '2GB • 1 Core • 10GB NVMe • Casual SMP', price: 'Rp17.000' },
        { name: '3GB RAM', spec: '3GB • 2 Core • 20GB NVMe • Small SMP', price: 'Rp25.500' },
        { name: '4GB RAM', spec: '4GB • 2 Core • 30GB NVMe • Stabil & ringan', price: 'Rp34.000' },
        { name: '5GB RAM', spec: '5GB • 3 Core • 40GB NVMe • Medium SMP', price: 'Rp42.500' },
        { name: '6GB RAM', spec: '6GB • 3 Core • 50GB NVMe • Player ramai', price: 'Rp51.000' },
        { name: '7GB RAM', spec: '7GB • 4 Core • 55GB NVMe • Plugin aktif', price: 'Rp59.500' },
        { name: '8GB RAM', spec: '8GB • 4 Core • 60GB NVMe • Server besar', price: 'Rp68.000' },
        { name: '9GB RAM', spec: '9GB • 4 Core • 70GB NVMe • Stabil tinggi', price: 'Rp76.500' },
        { name: '10GB RAM', spec: '10GB • 4 Core • 80GB NVMe • Komunitas besar', price: 'Rp85.000' },
        { name: '11GB RAM', spec: '11GB • 5 Core • 90GB NVMe • Heavy load', price: 'Rp93.500' },
        { name: '12GB RAM', spec: '12GB • 5 Core • 100GB NVMe • Premium SMP', price: 'Rp102.000' },
        { name: '13GB RAM', spec: '13GB • 5 Core • 105GB NVMe • High traffic', price: 'Rp110.500' },
        { name: '14GB RAM', spec: '14GB • 5 Core • 110GB NVMe • Enterprise', price: 'Rp119.000' },
        { name: '15GB RAM', spec: '15GB • 6 Core • 115GB NVMe • Extreme load', price: 'Rp127.500' },
        { name: '16GB RAM', spec: '16GB • 6 Core • 120GB NVMe • Ultra performance', price: 'Rp136.000' }
      ]
    },
    {
      id: 'vps',
      icon: '☁️',
      name: 'VPS Cloud OVH',
      desc: 'Scalable VPS for apps, sites and game servers with DDoS protection.',
      badge: 'Cooming Soon',
      packages: [
        { name: 'Belum Ready', spec: 'Restock sedang dipersiapkan', price: '-' }
      ]
    },


    {
      id: 'web',
      icon: '🌐',
      name: 'Website Hosting',
      desc: 'Reliable shared hosting with free SSL and easy management.',
      packages: [
        { name: 'Starter', spec: '1GB Storage', price: 'Rp15.000' },
        { name: 'Basic', spec: '5GB Storage', price: 'Rp30.000' },
        { name: 'Pro', spec: '10GB Storage', price: 'Rp50.000' }
      ]
    },

    {
      id: 'nodejs',
      icon: '⚡',
      name: 'Node.js Hosting',
      desc: 'Lightweight containers optimized for Node.js applications and APIs.',
      packages: [
        { name: '2GB RAM', spec: '2GB • Perfect for small apps', price: 'Rp2.000' },
        { name: '4GB RAM', spec: '4GB • Standard tier', price: 'Rp4.000' },
        { name: '6GB RAM', spec: '6GB • Growing apps', price: 'Rp6.000' },
        { name: '8GB RAM', spec: '8GB • Production ready', price: 'Rp8.000' },
        { name: '10GB RAM', spec: '10GB • High performance', price: 'Rp10.000' },
        { name: '11GB RAM', spec: '11GB • Enterprise tier', price: 'Rp12.000' }
      ]
    },


    {
      id: 'vps-low',
      icon: '🔵',
      name: 'TIER LOW',
      desc: 'Entry-level VPS for low-cost projects.',
      packages: [
        { name: 'RAM 4GB | 2 Core', spec: '4GB RAM • 2 Core', price: 'Rp25.000' },
        { name: 'RAM 8GB | 4 Core', spec: '8GB RAM • 4 Core', price: 'Rp30.000' },
        { name: 'RAM 16GB | 4 Core', spec: '16GB RAM • 4 Core', price: 'Rp35.000' },
        { name: 'RAM 16GB | 8 Core', spec: '16GB RAM • 8 Core', price: 'Rp50.000' }
      ]
    },

    {
      id: 'vps-high',
      icon: '🔵',
      name: 'TIER HIGH',
      desc: 'Higher-tier VPS for production workloads.',
      packages: [
        { name: 'RAM 4GB | 2 Core', spec: '4GB RAM • 2 Core', price: 'Rp30.000' },
        { name: 'RAM 8GB | 4 Core', spec: '8GB RAM • 4 Core', price: 'Rp35.000' },
        { name: 'RAM 16GB | 4 Core', spec: '16GB RAM • 4 Core', price: 'Rp40.000' }
      ]
    },

    {
      id: 'vps-highplus',
      icon: '🔷',
      name: 'TIER HIGH+',
      desc: 'Enhanced VPS with more resources and bandwidth.',
      packages: [
        { name: 'RAM 4GB | 2 Core', spec: '4GB RAM • 2 Core', price: 'Rp45.000' },
        { name: 'RAM 8GB | 4 Core', spec: '8GB RAM • 4 Core', price: 'Rp50.000' },
        { name: 'RAM 16GB | 4 Core', spec: '16GB RAM • 4 Core', price: 'Rp55.000' }
      ]
    },

    {
      id: 'vps-ultra',
      icon: '⚫',
      name: 'TIER ULTRA',
      desc: 'Top-tier VPS for enterprise-grade applications.',
      packages: [
        { name: 'RAM 4GB | 2 Core', spec: '4GB RAM • 2 Core', price: 'Rp55.000' },
        { name: 'RAM 8GB | 4 Core', spec: '8GB RAM • 4 Core', price: 'Rp70.000' },
        { name: 'RAM 16GB | 4 Core', spec: '16GB RAM • 4 Core', price: 'Rp75.000' },
        { name: 'RAM 16GB | 8 Core', spec: '16GB RAM • 8 Core', price: 'Rp140.000' }
      ]
    },

    {
      id: 'domain',
      icon: '🔖', 
      name: 'Domain',
      desc: 'Domain registration for global and local TLDs.',
      packages: [
       { name: 'DOMAIN [PROMO] com', spec: '1 year', price: 'Rp111.500' },
       { name: 'DOMAIN net', spec: '1 year', price: 'Rp235.500' },
       { name: 'DOMAIN [PROMO] xyz', spec: '1 year', price: 'Rp36.999' },
       { name: 'DOMAIN org', spec: '1 year', price: 'Rp145.000' },
       { name: 'DOMAIN info', spec: '1 year', price: 'Rp359.999' },
       { name: 'DOMAIN ac.id', spec: '1 year', price: 'Rp75.000' },
       { name: 'DOMAIN biz', spec: '1 year', price: 'Rp187.000' },
       { name: 'DOMAIN name', spec: '1 year', price: 'Rp145.000' },
       { name: 'DOMAIN id', spec: '1 year', price: 'Rp235.999' },
       { name: 'DOMAIN it.com', spec: '1 year', price: 'Rp145.000' },
       { name: 'DOMAIN community', spec: '1 year', price: 'Rp560.000' },
       { name: 'DOMAIN [PROMO] web.id', spec: '1 year', price: 'Rp14.000' },
       { name: 'DOMAIN [PROMO] my.id', spec: '1 year', price: 'Rp14.999' },
       { name: 'DOMAIN [PROMO] biz.id', spec: '1 year', price: 'Rp14.999' },
       { name: 'DOMAIN net.id', spec: '1 year', price: 'Rp135.999' },
       { name: 'DOMAIN [PROMO] cloud', spec: '1 year', price: 'Rp36.999' },
       { name: 'DOMAIN [PROMO] co.id', spec: '1 year', price: 'Rp165.999' }
     ]
   }, 


    {
      id: 'dedicated',
      icon: '🖥️',
      name: 'Dedicated Server',
      desc: 'Bare metal servers for maximum performance.',
      packages: [
        { name: '8 vCPU / 32GB RAM / Nvme SSD', spec: '8vCPU • 32GB • NVMe SSD', price: 'Rp450.000' },
        { name: '16 vCPU / 64GB RAM / Nvme SSD', spec: '16vCPU • 64GB • NVMe SSD', price: 'Rp800.000' }
      ]
    },

    {
      id: 'desain',
      icon: '🎨',
      name: 'Desain',
      desc: 'Layanan desain grafis dan UI/UX.',
      packages: [
        { name: 'Paket Desain Sederhana', spec: 'Logo / Banner kecil', price: 'Rp50.000' }
      ]
    },

    {
      id: 'desain-logo',
      icon: '✏️',
      name: 'Desain Logo',
      desc: 'Logo kustom untuk brand Anda.',
      packages: [ { name: 'Logo Basic', spec: '1 konsep', price: 'Rp75.000' } ]
    },

    {
      id: 'desain-banner',
      icon: '🖼️',
      name: 'Desain Banner',
      desc: 'Banner promosi untuk web dan sosial media.',
      packages: [ { name: 'Banner 1', spec: 'Banner 1 ukuran', price: 'Rp40.000' } ]
    },

    {
      id: 'desain-poster',
      icon: '📣',
      name: 'Desain Poster',
      desc: 'Poster acara dan promosi.',
      packages: [ { name: 'Poster A4', spec: '1 desain', price: 'Rp60.000' } ]
    },

    {
      id: 'uiux',
      icon: '🧭',
      name: 'UI/UX Design',
      desc: 'Design untuk aplikasi web dan mobile.',
      packages: [ { name: 'UI/UX Starter', spec: 'Wireframe + Mockup', price: 'Rp350.000' } ]
    },

    {
      id: 'desain-kartunama',
      icon: '📇',
      name: 'Desain Kartu Nama',
      desc: 'Kartu nama profesional.',
      packages: [ { name: 'Kartu Nama', spec: '2 sisi, 1 revisi', price: 'Rp35.000' } ]
    },

    {
      id: 'produk-digital',
      icon: '💾',
      name: 'Produk Digital',
      desc: 'E-book, software, template dan lisensi.',
      packages: [ { name: 'Paket Digital', spec: 'Berbagai produk digital', price: 'Mulai Rp10.000' } ]
    },

    {
      id: 'ebook',
      icon: '📚',
      name: 'E-Book',
      desc: 'E-book dan materi digital.',
      packages: [ { name: 'E-Book', spec: 'Per judul', price: 'Rp20.000' } ]
    },

    {
      id: 'software-tools',
      icon: '🧰',
      name: 'Software & Tools',
      desc: 'Software, tools dan utilities digital.',
      packages: [ { name: 'License', spec: 'Per lisensi', price: 'Rp50.000' } ]
    },

    {
      id: 'lisensi-key',
      icon: '🔑',
      name: 'Lisensi & Key',
      desc: 'Lisensi software dan product keys.',
      packages: [ { name: 'Key Basic', spec: 'Per key', price: 'Rp30.000' } ]
    },

    {
      id: 'template-digital',
      icon: '📦',
      name: 'Template Digital',
      desc: 'Template website, presentasi dan lain-lain.',
      packages: [ { name: 'Template', spec: 'Per item', price: 'Rp25.000' } ]
    },

    {
      id: 'jasa-buat-bot',
      icon: '🤝',
      name: 'Jasa Buat Bot',
      desc: 'Jasa pembuatan bot untuk platform populer.',
      packages: [
        { name: 'Fitur Bot Basic (5-7 Fitur)', spec: '5-7 Fitur', price: 'Rp25.000' },
        { name: 'Fitur Bot Medium (10-14 Fitur)', spec: '10-14 Fitur', price: 'Rp35.000' },
        { name: 'Fitur Bot Custom (Fitur Sesuai Keinginan)', spec: 'Custom Fitur', price: 'Rp50.000' }
    ]
    },


    {
      id: 'akun-premium',
      icon: '🎫',
      name: 'Akun Premium',
      desc: 'Akun premium dan langganan.',
      packages: [
        { name: 'Netflix Premium (1 Bulan)', spec: '1 Bulan', price: 'Rp35.000' },
        { name: 'Spotify Premium (1 Bulan)', spec: '1 Bulan', price: 'Rp39.000' },
        { name: 'Capcut Pro NoGaransi (1 Bulan)', spec: '1 Bulan', price: 'Rp18.000' }
      ]
    }, 

    {
      id: 'faq',
      icon: '❓',
      name: 'Pertanyaan Umum',
      desc: 'Informasi dan FAQ tentang layanan kami.',
      packages: [ { name: 'FAQ', spec: 'Informasi umum', price: '-' } ]
    }
  ];

  // Testimonial Data: 10+ Real Reviews
  const testimonials = [
    { name: 'Riko', text: 'Layanan hosting sangat cepat dan stabil, tidak pernah lag!', rating: 5 },
    { name: 'Sinta', text: 'Support admin sangat responsif, jawab cepat. Recommended!', rating: 5 },
    { name: 'Andi', text: 'Harga terjangkau banget untuk kualitas sebaik ini. Puas!', rating: 5 },
    { name: 'Dewi', text: 'Server jarang down, uptime terjamin 99%+', rating: 5 },
    { name: 'Bima', text: 'Setup cepat, langsung bisa pakai tanpa ribet.', rating: 5 },
    { name: 'Tasya', text: 'Panel kontrol mudah digunakan, fitur lengkap sekali.', rating: 5 },
    { name: 'Rendra', text: 'DDoS protection sangat kuat, main game tanpa khawatir.', rating: 5 },
    { name: 'Eka', text: 'Bandwidth unlimited, streaming lancar 24 jam non stop.', rating: 5 },
    { name: 'Hanif', text: 'Migrasi server gratis dan cepat, team profesional.', rating: 5 },
    { name: 'Lina', text: 'Harga stabil, tidak ada biaya tersembunyi. Transparan!', rating: 5 }
  ];

  // Initialize Footer Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // === RENDER CATEGORIES ===
  // grouping configuration: maps group id to title and list of category ids
  const groups = [
    { id: 'hosting', title: 'Hosting', items: ['web','nodejs','mc-bedrock','mc-java'] },
    { id: 'vps', title: 'VPS', items: ['vps-low','vps','vps-high','vps-highplus','vps-ultra'] },
    { id: 'domain', title: 'Domain & Dedicated', items: ['domain','dedicated'] },
    { id: 'desain', title: 'Desain', items: ['desain','desain-logo','desain-banner','desain-poster','uiux','desain-kartunama'] },
    { id: 'jasa', title: 'Jasa', items: ['jasa-buat-bot','akun-premium'] },
    { id: 'lainnya', title: 'Lainnya', items: ['produk-digital','ebook','software-tools','lisensi-key','template-digital','faq'] }
  ];

  function createCategoryElement(cat, idx) {
    const catEl = document.createElement('div');
    catEl.className = 'category';
    catEl.setAttribute('data-index', idx);
    catEl.setAttribute('data-id', cat.id || cat.name);

    const headerEl = document.createElement('h3');
    headerEl.innerHTML = `
      <div class="cat-left">
        <span class="cat-icon">${cat.icon || '📦'}</span>
        <div class="cat-meta">
          <span class="cat-name">${cat.name}</span>
          <span class="cat-desc">${cat.desc || ''}</span>
        </div>
      </div>
      <div class="cat-right">
        ${cat.badge ? `<span class="cat-badge">${cat.badge}</span>` : ''}
        <span class="category-toggle">▼</span>
      </div>
    `;

    const packagesListEl = document.createElement('div');
    packagesListEl.className = 'packages-list';

    (cat.packages || []).forEach(pkg => {
      const pkgEl = document.createElement('div');
      pkgEl.className = 'pkg';
      pkgEl.innerHTML = `
        <div class="pkg-left">
          <div class="title">${pkg.name}</div>
          <div class="meta">${pkg.spec}</div>
        </div>
        <div class="pkg-right">
          <div class="price">${pkg.price}</div>
          <div class="actions">
            <button class="btn-buy">Buy</button>
            <button class="btn-add">Add</button>
          </div>
        </div>
      `;

      pkgEl.querySelector('.btn-buy').addEventListener('click', () => openBuyModal(cat.id, cat.name, pkg.name, pkg.price));
      pkgEl.querySelector('.btn-add').addEventListener('click', () => pushNotif(`${pkg.name} ditambahkan ke keranjang!`));

      packagesListEl.appendChild(pkgEl);
    });

    // Toggle (single-open + move-to-top + open class)
    headerEl.addEventListener('click', () => {
      const container = document.getElementById('categories');
      const openLists = Array.from(container.querySelectorAll('.packages-list.show'));
      openLists.forEach(openList => {
        if (openList !== packagesListEl) {
          openList.classList.remove('show');
          const hdr = openList.previousElementSibling;
          if (hdr) {
            const tgl = hdr.querySelector('.category-toggle');
            if (tgl) tgl.classList.remove('open');
            const parentCat = hdr.parentElement;
            if (parentCat && parentCat.classList) parentCat.classList.remove('open');
          }
        }
      });

      const isOpen = packagesListEl.classList.contains('show');
      if (isOpen) {
        packagesListEl.classList.remove('show');
        headerEl.querySelector('.category-toggle').classList.remove('open');
        catEl.classList.remove('open');
        moveToOriginalPosition(catEl);
        return;
      }

      container.insertBefore(catEl, container.firstChild);
      packagesListEl.classList.add('show');
      headerEl.querySelector('.category-toggle').classList.add('open');
      catEl.classList.add('open');
    });

    catEl.appendChild(headerEl);
    catEl.appendChild(packagesListEl);
    return catEl;
  }

  function renderCategories() {
    const container = document.getElementById('categories');
    container.innerHTML = '';

    // render groups in order
    groups.forEach(group => {
      const grpEl = document.createElement('div');
      grpEl.className = 'category-group';
      grpEl.innerHTML = `<h2 class="group-title">${group.title}</h2>`;
      const grid = document.createElement('div');
      grid.className = 'group-grid';

      group.items.forEach(id => {
        const cat = categories.find(c => c.id === id);
        if (cat) {
          const idx = categories.indexOf(cat);
          grid.appendChild(createCategoryElement(cat, idx));
        }
      });

      grpEl.appendChild(grid);
      container.appendChild(grpEl);
    });

    // any categories not included in groups -> Others
    const groupedIds = groups.flatMap(g => g.items);
    const others = categories.filter(c => !groupedIds.includes(c.id));
    if (others.length) {
      const grpEl = document.createElement('div');
      grpEl.className = 'category-group';
      grpEl.innerHTML = `<h2 class="group-title">Lainnya</h2>`;
      const grid = document.createElement('div');
      grid.className = 'group-grid';
      others.forEach(cat => grid.appendChild(createCategoryElement(cat, categories.indexOf(cat))));
      grpEl.appendChild(grid);
      container.appendChild(grpEl);
    }

    // helper: move element back to its original position using data-index
    function moveToOriginalPosition(el) {
      const container = document.getElementById('categories');
      const originalIndex = parseInt(el.getAttribute('data-index'), 10);
      // find first element with data-index greater than originalIndex
      // since we now render grouped sections, restore by appending at end of group's grid
      const allCats = Array.from(container.querySelectorAll('.category'));
      if (originalIndex >= allCats.length) { container.appendChild(el); return; }
      // try to insert before the first element with data-index > originalIndex
      let inserted = false;
      for (const c of allCats) {
        const idx = parseInt(c.getAttribute('data-index') || '-1', 10);
        if (idx > originalIndex) { container.insertBefore(el, c); inserted = true; break; }
      }
      if (!inserted) container.appendChild(el);
    }
  }

  // === RENDER TESTIMONIALS ===
  function renderTestimonials() {
    const container = document.getElementById('testimonialsGrid');
    testimonials.forEach((testi, idx) => {
      const testiEl = document.createElement('div');
      testiEl.className = 'testi-item';
      testiEl.innerHTML = `
        <div class="testi-header">
          <div class="testi-avatar">${testi.name.charAt(0)}</div>
          <div>
            <div class="testi-name">${testi.name}</div>
          </div>
        </div>
        <div class="testi-text">${testi.text}</div>
        <div class="testi-stars">${'⭐'.repeat(testi.rating)}</div>
      `;
      container.appendChild(testiEl);
    });
  }

  // === RENDER PREVIEW TESTIMONIALS (Hero Section) ===
  function renderPreviewTestimonials() {
    const container = document.getElementById('testiPreview');
    testimonials.slice(0, 4).forEach(testi => {
      const bubbleEl = document.createElement('div');
      bubbleEl.className = 'bubble';
      bubbleEl.innerHTML = `
        <strong>${testi.name}</strong>
        <div class="text">"${testi.text}"</div>
        <div class="stars">${'⭐'.repeat(testi.rating)}</div>
      `;
      container.appendChild(bubbleEl);
    });
  }

  // === BUY MODAL LOGIC ===
  const buyModal = document.getElementById('buyModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCloseBtn2 = document.getElementById('modalCloseBtn2');
  const cancelQrisBtn = document.getElementById('cancelQrisBtn');
  const waContinue = document.getElementById('waContinue');

  // QRIS modal state
  let _qrisPoll = null;
  let _currentOrder = null;

  function parsePriceToNumber(priceStr) {
    if (!priceStr) return 10000;
    const digits = String(priceStr).replace(/[^0-9]/g, '');
    if (!digits) return 10000;
    // Try to interpret as full rupiah or with thousand separators
    const n = parseInt(digits, 10);
    return isNaN(n) ? 10000 : n;
  }

  async function safeParseResponse(res) {
    // Safely parse a fetch Response to JSON, tolerate empty or non-JSON bodies
    let text = "";
    try {
      text = await res.text();
    } catch (e) {
      return { ok: res.ok, rawText: "", data: {} };
    }
    if (!text) return { ok: res.ok, rawText: "", data: {} };
    try {
      const data = JSON.parse(text);
      return { ok: res.ok, rawText: text, data };
    } catch (e) {
      return { ok: res.ok, rawText: text, data: { raw: text } };
    }
  }

  function deriveFulfillPayload(categoryId, packageName, orderId) {
    // explicit mapping table for common packages (categoryId + packageName)
    const key = `${categoryId}::${String(packageName || '').toLowerCase()}`;
    const mapping = {
      // Minecraft / panel packages
      'mc-java::1gb ram': { productKey: 'panel', planKey: 'panel-1gb', inputs: { name: `user${orderId}` } },
      'mc-java::2gb ram': { productKey: 'panel', planKey: 'panel-2gb', inputs: { name: `user${orderId}` } },
      'mc-java::3gb ram': { productKey: 'panel', planKey: 'panel-3gb', inputs: { name: `user${orderId}` } },
      'mc-java::4gb ram': { productKey: 'panel', planKey: 'panel-4gb', inputs: { name: `user${orderId}` } },
      'mc-bedrock::1gb ram': { productKey: 'panel', planKey: 'panel-1gb', inputs: { name: `user${orderId}` } },
      'mc-bedrock::2gb ram': { productKey: 'panel', planKey: 'panel-2gb', inputs: { name: `user${orderId}` } },
      // generic packages
      'web::starter': { productKey: 'panel', planKey: 'panel-1gb', inputs: { name: `user${orderId}` } },
      'web::basic': { productKey: 'panel', planKey: 'panel-2gb', inputs: { name: `user${orderId}` } },
      'web::pro': { productKey: 'panel', planKey: 'panel-3gb', inputs: { name: `user${orderId}` } },
      // hero quick buy
      'mc-java::mc pro': { productKey: 'panel', planKey: 'panel-2gb', inputs: { name: `user${orderId}` } },
      // VPS tiers (map by keywords)
      'vps-low::ram 4gb | 2 core': { productKey: 'vps', planKey: 'vps-2c-4g', inputs: { hostname: `srv-${orderId}` } },
      'vps-low::ram 8gb | 4 core': { productKey: 'vps', planKey: 'vps-4c-8g', inputs: { hostname: `srv-${orderId}` } },
      'vps-low::ram 16gb | 4 core': { productKey: 'vps', planKey: 'vps-4c-16g', inputs: { hostname: `srv-${orderId}` } },
      'vps-high::ram 4gb | 2 core': { productKey: 'vps', planKey: 'vps-2c-4g', inputs: { hostname: `srv-${orderId}` } },
      'vps-high::ram 8gb | 4 core': { productKey: 'vps', planKey: 'vps-4c-8g', inputs: { hostname: `srv-${orderId}` } },
    };

    if (mapping[key]) return mapping[key];

    // fallback heuristics: if category looks like panel-friendly
    if (!categoryId) return { productKey: 'manual', planKey: 'manual', inputs: {} };
    if (categoryId.startsWith('mc') || categoryId === 'web' || categoryId === 'nodejs') {
      return { productKey: 'panel', planKey: 'panel-2gb', inputs: { name: (`user${orderId}`).slice(0, 16) } };
    }
    if (categoryId.startsWith('vps')) {
      return { productKey: 'vps', planKey: 'vps-2c-2g', inputs: { hostname: `srv-${orderId}` } };
    }
    if (categoryId === 'domain') {
      return { productKey: 'manual', planKey: 'domain', inputs: {} };
    }
    return { productKey: 'manual', planKey: 'manual', inputs: {} };
  }
  async function openBuyModal(categoryId, categoryName, packageName, priceStr) {
    buyModal.classList.remove('hidden');
    const qrisBox = buyModal.querySelector('.qris-box');
    const placeholder = qrisBox.querySelector('.qris-placeholder');
    let img = placeholder.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      img.style.maxWidth = '200px';
      img.style.height = 'auto';
      img.style.borderRadius = '8px';
      placeholder.appendChild(img);
    }

    const statusElId = 'qrisStatusEl';
    let statusEl = buyModal.querySelector('#' + statusElId);
    if (!statusEl) {
      statusEl = document.createElement('div');
      statusEl.id = statusElId;
      statusEl.style.marginTop = '10px';
      statusEl.style.fontSize = '14px';
      statusEl.style.color = '#666';
      qrisBox.appendChild(statusEl);
    }

    // store modal context (not yet created order)
    buyModal.querySelector('#buyInputName').value = '';
    buyModal.querySelector('#buyInputPassword').value = '';
    // derive defaults
    const defaults = deriveFulfillPayload(categoryId, packageName, String(Date.now()).slice(-6));
    if (defaults?.inputs?.name) buyModal.querySelector('#buyInputName').value = defaults.inputs.name;
    if (defaults?.inputs?.hostname) buyModal.querySelector('#buyInputHostname').value = defaults.inputs.hostname;

    // store pending data
    _currentOrder = { orderId: null, amount: parsePriceToNumber(priceStr), categoryId, packageName, status: 'pending' };
    statusEl.textContent = 'Isi data (nama/hostname) lalu klik "Buat QRIS & Lihat".';
    img.src = '';

    // hide cancel button until QR created
    if (cancelQrisBtn) cancelQrisBtn.style.display = 'none';

    // wire create QR button
    const createBtn = buyModal.querySelector('#createQrisBtn');
    createBtn.onclick = async () => {
      await createQrisFromModal();
    };
  }

  async function createQrisFromModal() {
    const name = buyModal.querySelector('#buyInputName').value.trim();
    const password = buyModal.querySelector('#buyInputPassword').value.trim();
    const categoryId = _currentOrder?.categoryId;
    const packageName = _currentOrder?.packageName;
    const amount = _currentOrder?.amount || 10000;

    const fulfillInfo = deriveFulfillPayload(categoryId, packageName, String(Date.now()).slice(-6));
    // choose required input based on productKey
    if (fulfillInfo.productKey === 'panel' && !name) {
      // not strictly required, but we prefer a username
      if (!confirm('Username tidak diisi. Lanjutkan tanpa username?')) return;
    }

    // create order id now
    const orderId = `order-${Date.now()}-${Math.floor(Math.random()*9000+100)}`;
    _currentOrder.orderId = orderId;
    _currentOrder.status = 'created';
    _currentOrder.fulfillInputs = Object.assign({}, fulfillInfo.inputs || {}, { name, password });

    // UI
    const qrisBox = buyModal.querySelector('.qris-box');
    const placeholder = qrisBox.querySelector('.qris-placeholder');
    const img = placeholder.querySelector('img');
    const statusEl = buyModal.querySelector('#qrisStatusEl');
    statusEl.textContent = 'Membuat QRIS...';
    img.src = '';

    try {
      const r = await fetch('/api/qris-create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, amount })
      });
      const parsed = await safeParseResponse(r);
      const data = parsed.data || {};
      if (!r.ok) {
        const msg = data?.error || parsed.rawText || (`Request failed (${r.status})`);
        throw new Error(msg);
      }

      const qr = data?.qr || {};
      if (qr.dataUrl) {
        img.src = qr.dataUrl;
        statusEl.textContent = 'Silakan scan QRIS dengan aplikasi pembayaran Anda.';
        if (cancelQrisBtn) cancelQrisBtn.style.display = 'inline-block';
      } else if (qr.paymentNumber) {
        img.src = '';
        statusEl.textContent = `Kode pembayaran: ${qr.paymentNumber}. Silakan gunakan di aplikasi.`;
        if (cancelQrisBtn) cancelQrisBtn.style.display = 'inline-block';
      } else {
        statusEl.textContent = 'Gagal mendapatkan QRIS dari server. Coba kembali atau hubungi admin.';
      }

      // update whatsapp continue link to include order info
      const waNumber = '6285137445216';
      const waText = encodeURIComponent(`Halo admin, saya telah membayar Order ${orderId} Paket ${packageName}. Mohon konfirmasi.`);
      waContinue.href = `https://wa.me/${waNumber}?text=${waText}`;

      // start polling and pass fulfill inputs
      startPollingOrder(orderId, amount, categoryId, packageName, statusEl, _currentOrder.fulfillInputs);
    } catch (err) {
      statusEl.textContent = 'Error: ' + String(err.message || err);
    }
  }

  function closeBuyModal() {
    // if we created an order but it's not fulfilled yet, attempt cancel
    if (_currentOrder && _currentOrder.status === 'created') {
      cancelOrderOnServer(_currentOrder);
    }
    buyModal.classList.add('hidden');
    stopPolling();
    _currentOrder = null;
  }

  async function cancelOrderOnServer(order) {
    if (!order) return;
    try {
      await fetch('/api/qris-cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: order.orderId, amount: order.amount })
      });
    } catch (e) {
      // ignore
    }
  }

  function stopPolling() {
    if (_qrisPoll) {
      clearInterval(_qrisPoll);
      _qrisPoll = null;
    }
  }

  function startPollingOrder(orderId, amount, categoryId, packageName, statusEl, fulfillInputs) {
    stopPolling();
    _qrisPoll = setInterval(async () => {
      try {
        const qs = new URLSearchParams({ orderId, amount: String(amount) }).toString();
        const r = await fetch('/api/qris-detail?' + qs);
        const parsed = await safeParseResponse(r);
        const data = parsed.data || {};
        if (!r.ok) {
          // still allow checking parsed.rawText for debugging
          throw new Error(data?.error || parsed.rawText || `Polling failed (${r.status})`);
        }

        const tx = data?.transaction || data?.data || data;
        const status = String(tx?.status || tx?.transaction_status || tx?.state || tx?.message || '').toUpperCase();
        const looksPaid = /PAID|SUCCESS|SETTLED|COMPLETED|BERHASIL|LUNAS/.test(status);
        const looksFailed = /FAILED|EXPIRED|CANCEL|CANCELED|REJECT|DECLINED/.test(status);
        if (looksPaid || looksFailed) {
          stopPolling();
          if (looksPaid) {
            statusEl.textContent = 'Pembayaran terdeteksi. Memproses pesanan...';
          } else {
            statusEl.textContent = 'Transaksi gagal/expired.';
          }
          // attempt fulfillment only when paid
          if (looksPaid) {
          stopPolling();
            const fulfillInfo = fulfillInputs || deriveFulfillPayload(categoryId, packageName, orderId.replace(/[^0-9]/g, ''));
            try {
              const fr = await fetch('/api/fulfill', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ orderId, amount, productKey: fulfillInfo.productKey, planKey: fulfillInfo.planKey, inputs: fulfillInfo })
              });
              const pres = await safeParseResponse(fr);
              const fd = pres.data || {};
              if (!fr.ok) throw new Error(fd?.error || pres.rawText || 'Fulfill failed');
              statusEl.textContent = 'Transaksi sukses — pesanan diproses. Cek notifikasi dan WhatsApp admin.';
              pushNotif(`✅ Order ${orderId} berhasil dan fulfillment dijalankan.`);
              if (_currentOrder) _currentOrder.status = 'fulfilled';
              // set whatsapp to include success
              const waNumber = '6285137445216';
              const waText = encodeURIComponent(`Halo admin, saya sudah membayar Order ${orderId}. Status: SUCCESS. Mohon konfirmasi dan kirim akses.`);
              waContinue.href = `https://wa.me/${waNumber}?text=${waText}`;
            } catch (fe) {
              statusEl.textContent = 'Pembayaran terkonfirmasi, namun fulfillment gagal: ' + String(fe.message || fe);
              pushNotif(`⚠️ Order ${orderId} gagal fulfillment: ${String(fe.message || fe)}`);
              if (_currentOrder) _currentOrder.status = 'paid';
              const waNumber = '6285137445216';
              const waText = encodeURIComponent(`Halo admin, saya sudah membayar Order ${orderId}. Status: PAID but fulfillment failed: ${String(fe.message || fe)}. Mohon bantuannya.`);
              waContinue.href = `https://wa.me/${waNumber}?text=${waText}`;
            }
          } else {
            // failed/expired
            if (_currentOrder) _currentOrder.status = 'failed';
            pushNotif(`❌ Order ${orderId} gagal/expired.`);
            const waNumber = '6285137445216';
            const waText = encodeURIComponent(`Halo admin, pembayaran untuk Order ${orderId} gagal/expired. Mohon info.`);
            waContinue.href = `https://wa.me/${waNumber}?text=${waText}`;
          }
        } else {
          // update status text if available
          const human = tx?.status || tx?.transaction_status || tx?.state || tx?.message || '';
          statusEl.textContent = human ? `Menunggu pembayaran — status: ${human}` : 'Menunggu pembayaran...';
        }
      } catch (err) {
        // ignore transient errors, show small hint
        statusEl.textContent = 'Menunggu pembayaran...';
      }
    }, 3000);
  }

  modalBackdrop.addEventListener('click', closeBuyModal);
  modalClose.addEventListener('click', closeBuyModal);
  modalCloseBtn.addEventListener('click', closeBuyModal);
  if (modalCloseBtn2) modalCloseBtn2.addEventListener('click', closeBuyModal);
  if (cancelQrisBtn) cancelQrisBtn.addEventListener('click', async () => {
    if (_currentOrder && _currentOrder.status === 'created') {
      try {
        await cancelOrderOnServer(_currentOrder);
        _currentOrder.status = 'cancelled';
        const statusEl = buyModal.querySelector('#qrisStatusEl');
        if (statusEl) statusEl.textContent = 'Transaksi dibatalkan.';
        stopPolling();
        if (cancelQrisBtn) cancelQrisBtn.style.display = 'none';
      } catch (e) {
        const statusEl = buyModal.querySelector('#qrisStatusEl');
        if (statusEl) statusEl.textContent = 'Gagal membatalkan transaksi.';
      }
    }
  });

  document.getElementById('buyNowBtn').addEventListener('click', () => {
    openBuyModal('mc-java', 'Hosting Minecraft Java', 'MC Pro', 'Rp12.000');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // === PUSH NOTIFICATIONS ===
  function pushNotif(text) {
    const notifContainer = document.getElementById('notifContainer');
    const notifEl = document.createElement('div');
    notifEl.className = 'notif';
    notifEl.textContent = text;
    notifContainer.appendChild(notifEl);

    setTimeout(() => {
      notifEl.classList.add('fadeOut');
      setTimeout(() => notifEl.remove(), 400);
    }, 5000);
  }

  // === SIMULATED PURCHASE NOTIFICATIONS ===
  const packages = ['MC Pro', 'VPS 4GB', 'Pterodactyl Panel', 'Bot Premium', 'Cloud Unlimited', 'Game 16 Slot'];
  setInterval(() => {
    const pkg = packages[Math.floor(Math.random() * packages.length)];
    const userId = Math.floor(Math.random() * 900) + 100;
    pushNotif(`✅ User${userId} just bought ${pkg}!`);
  }, 15000);

  // === REVIEWS SYSTEM (LocalStorage) ===
  function loadReviews() {
    const reviewsList = document.getElementById('latestReviews');
    const reviews = JSON.parse(localStorage.getItem('neruva_reviews') || '[]');
    reviewsList.innerHTML = '';

    reviews.slice().reverse().forEach(review => {
      const reviewEl = document.createElement('div');
      reviewEl.className = 'review';
      reviewEl.innerHTML = `
        <div class="meta">
          <strong>${review.name}</strong> • ${new Date(review.ts).toLocaleDateString('id-ID')}
          <div style="color:#ffd700;font-size:12px;">${'⭐'.repeat(review.rating)}</div>
        </div>
        <div class="text">"${review.text}"</div>
      `;
      reviewsList.appendChild(reviewEl);
    });
  }

  document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('revName').value.trim();
    const text = document.getElementById('revText').value.trim();
    const rating = parseInt(document.getElementById('revRating').value, 10);

    if (!name || !text) {
      alert('Mohon isi nama dan saran Anda.');
      return;
    }

    const reviews = JSON.parse(localStorage.getItem('neruva_reviews') || '[]');
    reviews.push({
      name,
      text,
      rating,
      ts: Date.now()
    });
    localStorage.setItem('neruva_reviews', JSON.stringify(reviews));

    loadReviews();
    document.getElementById('reviewForm').reset();
    pushNotif('✅ Terima kasih! Review Anda berhasil dikirim.');
  });

  // Load initial reviews from localStorage, or use sample data
  function initializeReviews() {
    if (!localStorage.getItem('neruva_reviews')) {
      const initialReviews = testimonials.map(t => ({
        name: t.name,
        text: t.text,
        rating: t.rating,
        ts: Date.now()
      }));
      localStorage.setItem('neruva_reviews', JSON.stringify(initialReviews));
    }
    loadReviews();
  }

  // === CHAT WIDGET ===
  const chatWidget = document.getElementById('chatWidget');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatToggle = document.getElementById('chatToggle');

  chatSend.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  function sendMessage() {
    const msg = chatInput.value.trim();
    if (!msg) return;

    appendChatMessage('Anda: ' + msg);
    chatInput.value = '';

    setTimeout(() => {
      appendChatMessage('Support: Terima kasih telah menghubungi kami! Tim kami akan merespon segera.');
    }, 800);
  }

  function appendChatMessage(text) {
    const msgEl = document.createElement('div');
    msgEl.textContent = text;
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Chat toggle
  chatToggle.addEventListener('click', (e) => {
    e.preventDefault();
    const isOpen = chatMessages.style.display !== 'none';
    chatMessages.style.display = isOpen ? 'none' : 'flex';
    chatInput.parentElement.style.display = isOpen ? 'none' : 'flex';
    chatToggle.textContent = isOpen ? '+' : '−';
  });

  // Initialize on load
  function init() {
    renderCategories();
    renderTestimonials();
    renderPreviewTestimonials();
    initializeReviews();

    // Add initial chat message
    appendChatMessage('Support: Halo! Ada yang bisa dibantu?');

    // Mobile menu toggle (optional future enhancement)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        const nav = document.querySelector('.nav');
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
      });
    }
  }

  // Run on DOM load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
