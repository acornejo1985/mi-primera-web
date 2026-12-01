/* ============================================================
   Sabores de mi Tierra — interacciones de la página
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  const filters = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll(".product-card");
  const addButtons = document.querySelectorAll(".add-btn");
  const cartCount = document.getElementById("cartCount");
  const cartBtn = document.getElementById("cartBtn");
  const toast = document.getElementById("toast");
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  const year = document.getElementById("year");

  let cartItems = 0;
  let toastTimer;

  /* ---------- Año del pie de página ---------- */
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Menú mobile ---------- */
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  /* ---------- Filtros de productos ---------- */
  filters.forEach((chip) => {
    chip.addEventListener("click", () => {
      filters.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");

      const filter = chip.dataset.filter;
      cards.forEach((card) => {
        const show = filter === "todos" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Carrito (contador simple) ---------- */
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  };

  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      cartItems += 1;
      if (cartCount) {
        cartCount.textContent = cartItems;
        cartCount.classList.add("bump");
        setTimeout(() => cartCount.classList.remove("bump"), 250);
      }
      showToast(`Agregaste "${button.dataset.name}" al carrito 🧺`);
    });
  });

  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      if (cartItems === 0) {
        showToast("Tu carrito está vacío. ¡Sumá algún producto!");
      } else {
        const texto = cartItems === 1 ? "1 producto" : `${cartItems} productos`;
        showToast(`Tenés ${texto} en el carrito. Escribinos para cerrar el pedido.`);
      }
    });
  }

  /* ---------- Formulario de contacto ---------- */
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      formNote.classList.remove("error");

      const nombre = form.nombre.value.trim();
      const email = form.email.value.trim();
      const mensaje = form.mensaje.value.trim();
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!nombre || !email || !mensaje) {
        formNote.textContent = "Completá todos los campos para enviar tu mensaje.";
        formNote.classList.add("error");
        return;
      }

      if (!emailValido) {
        formNote.textContent = "Revisá el email: parece que falta algo.";
        formNote.classList.add("error");
        return;
      }

      formNote.textContent = `¡Gracias, ${nombre}! Te vamos a responder a ${email} a la brevedad.`;
      form.reset();
    });
  }
});
