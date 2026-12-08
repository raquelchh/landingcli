
/* =========================================
   CONFIGURAÇÃO DO CLIENTE
   ALTERAR ESTES DADOS 
========================================= */

const CONFIG = {
  businessName: "Studio Belle",
  professionalName: "Nome da profissional",

  // Coloque o número com DDI + DDD, sem espaços.
  // Exemplo: 5548999999999
  whatsapp: "5548999999999",

  city: "São José - SC",
  address: "Rua Exemplo, 100 - Centro, São José - SC",
  hours: "Segunda a sábado, das 9h às 18h",

  instagram: "https://instagram.com/",
  instagramUser: "@seuperfil",

  // Serviços que serão exibidos nos cards.
  services: [
    {
      name: "Sobrancelhas",
      description: "Design, henna, brow lamination e valorização do olhar.",
      image: "images/sobrancelhas.jpg"
    },
    {
      name: "Cílios",
      description: "Extensão, manutenção, lash lifting e efeito natural.",
      image: "images/cilios.jpg"
    },
    {
      name: "Maquiagem",
      description: "Produções especiais para eventos e ocasiões importantes.",
      image: "images/maquiagem.jpg"
    },
    {
      name: "Manicure",
      description: "Esmaltação, cuidados com as unhas e alongamentos.",
      image: "images/manicure.jpg"
    },
    {
      name: "Cabelos",
      description: "Escova, penteados, hidratação e cuidados capilares.",
      image: "images/cabelos.jpg"
    },
    {
      name: "Estética facial",
      description: "Limpeza de pele, hidratação e tratamentos faciais.",
      image: "images/estetica-facial.jpg"
    },
    {
      name: "Depilação",
      description: "Cuidados para uma pele macia e bem tratada.",
      image: "images/depilacao.jpg"
    },
    {
      name: "Massagem",
      description: "Relaxamento, bem-estar e momentos de autocuidado.",
      image: "images/massagem.jpg"
    }
  ],

  // Utilize somente depoimentos verdadeiros e autorizados.
  testimonials: [
    // Exemplo:
    // {
    //   name: "Maria",
    //   text: "Adorei o atendimento! Recomendo muito.",
    //   service: "Manicure"
    // }
  ]
};


/* =========================================
   FUNÇÕES GERAIS
========================================= */

// Cria link direto para o WhatsApp.
function whatsappURL(message = "") {
  const number = CONFIG.whatsapp.replace(/\D/g, "");

  if (!number || number.includes("999999999")) {
    return null;
  }

  const text = message ||
    `Olá! Encontrei o site ${CONFIG.businessName} e gostaria de informações sobre os serviços.`;

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// Configura link com segurança.
function setExternalLink(element, url) {
  if (!element || !url) return;

  element.href = url;
  element.target = "_blank";
  element.rel = "noopener noreferrer";
}

// Fallback para fotos que não foram adicionadas.
function setupImageFallbacks() {
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;

      img.dataset.fallbackApplied = "true";

      const label = encodeURIComponent(
        img.alt || "Adicione sua fotografia"
      );

      img.src = `https://placehold.co/800x900/f0e2dc/8b6960?text=${label}`;
    });
  });
}


/* =========================================
   PERSONALIZAÇÃO AUTOMÁTICA
========================================= */

function updateBusinessInformation() {
  document.querySelectorAll("[data-business]").forEach(element => {
    element.textContent = CONFIG.businessName;
  });

  document.querySelectorAll("[data-professional]").forEach(element => {
    element.textContent = CONFIG.professionalName;
  });

  document.querySelectorAll("[data-address]").forEach(element => {
    element.textContent = CONFIG.address;
  });

  document.querySelectorAll("[data-hours]").forEach(element => {
    element.textContent = CONFIG.hours;
  });

  document.querySelectorAll("[data-city]").forEach(element => {
    element.textContent = CONFIG.city;
  });

  document.querySelectorAll("[data-instagram]").forEach(element => {
    element.textContent = CONFIG.instagramUser;
  });

  document.title = `${CONFIG.businessName} | Beleza & Estética`;

  document.querySelector('meta[name="description"]')
    ?.setAttribute(
      "content",
      `${CONFIG.businessName}: conheça nossos serviços de beleza e agende seu horário.`
    );

  document.getElementById("currentYear").textContent =
    new Date().getFullYear();

  // Instagram
  setExternalLink(
    document.getElementById("instagramLink"),
    CONFIG.instagram
  );

  setExternalLink(
    document.getElementById("footerInstagram"),
    CONFIG.instagram
  );

  // Google Maps
  const mapLink = document.getElementById("mapLink");

  if (mapLink) {
    const location = encodeURIComponent(
      `${CONFIG.address}, ${CONFIG.city}, Brasil`
    );

    mapLink.href =
      `https://www.google.com/maps/search/?api=1&query=${location}`;

    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
  }
}


/* =========================================
   WHATSAPP
========================================= */

function setupWhatsApp() {
  document.querySelectorAll(".whatsapp-link").forEach(link => {
    const url = whatsappURL();

    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#contato";

      link.addEventListener("click", event => {
        event.preventDefault();
        alert("Entre em contato para consultar o WhatsApp.");
      });
    }
  });
}


/* =========================================
   CARDS DE SERVIÇOS
========================================= */

function renderServices() {
  const container = document.getElementById("servicesGrid");

  if (!container) return;

  container.innerHTML = CONFIG.services.map((service, index) => `
    <article class="service-card">

      <div class="service-image">
        <img
          src="${service.image}"
          alt="${service.name}"
          loading="lazy"
        >
      </div>

      <div class="service-info">

        <h3>${service.name}</h3>

        <p>${service.description}</p>

        <a
          class="service-link"
          href="${whatsappURL(`Olá! Gostaria de informações sobre ${service.name} e os horários disponíveis.`) || "#contato"}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Agendar serviço ↗
        </a>

      </div>

    </article>
  `).join("");

  setupImageFallbacks();
}


/* =========================================
   DEPOIMENTOS
========================================= */

function renderTestimonials() {
  const container = document.getElementById("testimonialGrid");

  if (!container) return;

  if (!CONFIG.testimonials.length) {
    document.getElementById("depoimentos").style.display = "none";
    return;
  }

  container.innerHTML = CONFIG.testimonials.map(item => `
    <article class="testimonial-card">

      <div class="testimonial-stars" aria-label="5 estrelas">
        ★★★★★
      </div>

      <p>“${item.text}”</p>

      <strong>${item.name}</strong>

      <small>${item.service || "Cliente"}</small>

    </article>
  `).join("");
}


/* =========================================
   MENU MOBILE
========================================= */

function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("navMenu");

  if (!toggle || !menu) return;

  function closeMenu() {
    menu.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("active");

    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("no-scroll", isOpen);
  });

  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeMenu();
  });
}


/* =========================================
   EFEITO DO CABEÇALHO
========================================= */

function setupHeader() {
  const header = document.getElementById("header");

  if (!header) return;

  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 30);
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();
}


/* =========================================
   GALERIA E LIGHTBOX
========================================= */

function setupGallery() {
  const galleryItems = [
    ...document.querySelectorAll(".gallery-item")
  ];

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");

  const closeButton = document.getElementById("lightboxClose");
  const nextButton = document.getElementById("lightboxNext");
  const prevButton = document.getElementById("lightboxPrev");

  if (!galleryItems.length || !lightbox) return;

  let currentIndex = 0;

  function showImage(index) {
    currentIndex =
      (index + galleryItems.length) % galleryItems.length;

    const image = galleryItems[currentIndex].querySelector("img");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("no-scroll");

    lightboxImage.src = "";
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      showImage(index);
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  nextButton.addEventListener("click", () => {
    showImage(currentIndex + 1);
  });

  prevButton.addEventListener("click", () => {
    showImage(currentIndex - 1);
  });

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();

    if (event.key === "ArrowRight") {
      showImage(currentIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      showImage(currentIndex - 1);
    }
  });
}


/* =========================================
   INICIALIZAÇÃO
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  updateBusinessInformation();

  setupWhatsApp();

  renderServices();

  renderTestimonials();

  setupMobileMenu();

  setupHeader();

  setupGallery();

  setupImageFallbacks();

});
