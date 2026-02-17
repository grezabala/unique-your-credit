//CODIGO PARA EL MENU PRINCIPAL
/* =======  CODIGO PARA EL MUNU CIRCULAR ======= */
//FUNCTION PARA EL MENU CIRCULAR
function myMenuCircular() {
  var propMenuCircular = {
    menu_circular: document.getElementById("menu-circular"),
    myMenu: document.getElementById("myMenu"),
    menu_activo: false,
    elem_menu: document.querySelectorAll("#myMenu a"),
  };

  var metMenuCircular = {
    inicio: function () {
      const boton = propMenuCircular.menu_circular.querySelector("button");
      boton.addEventListener("click", metMenuCircular.toggleMenu);
      document.addEventListener("click", metMenuCircular.ocultarMenu);

      propMenuCircular.elem_menu.forEach((item) => {
        item.addEventListener("click", function (event) {
          event.stopPropagation();
        });
      });
    },

    toggleMenu: function (event) {
      event.stopPropagation();

      if (!propMenuCircular.menu_activo) {
        propMenuCircular.menu_activo = true;
        propMenuCircular.myMenu.classList.add("active");
      } else {
        metMenuCircular.cerrarMenu();
      }
    },

    cerrarMenu: function () {
      propMenuCircular.menu_activo = false;
      propMenuCircular.myMenu.classList.remove("active");
    },

    ocultarMenu: function () {
      if (!propMenuCircular.menu_circular.contains(event.target)) {
        metMenuCircular.cerrarMenu();
      }
    },
  };

  metMenuCircular.inicio();
}

document.addEventListener("DOMContentLoaded", myMenuCircular);

//Para el posicionamientos del Service Our Service
//Para el posicionamientos
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".card-service-button a");
  const portadas = document.querySelectorAll(".card-service-portada");

  // Mostrar LOANS al cargar
  portadas.forEach((p) => p.classList.remove("active"));
  buttons.forEach((b) => b.classList.remove("active"));
  portadas[0].classList.add("active");
  buttons[0].classList.add("active");

  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      // reset
      buttons.forEach((b) => b.classList.remove("active"));
      portadas.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");

      const targetId = btn.getAttribute("href").slice(1);
      const targetEl = document.getElementById(targetId);

      // Soporta id en el artículo o en la portada
      const portada = targetEl?.classList.contains("card-service-portada")
        ? targetEl
        : targetEl?.closest(".card-service-portada");

      if (portada) {
        portada.classList.add("active");
        // opcional: mantener el hash sin hacer scroll
        history.replaceState(null, "", `#${targetId}`);
      } else {
        console.warn("No se encontró la sección para:", targetId);
      }
    });
  });
});

//==== Modal ====
const modal = document.getElementById("myModal");
const btn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");

btn.onclick = function () {
  modal.style.display = "block";
};

closeBtn.onclick = function () {
  modal.style.display = "none";
};

window.onclick = function (event) {
  if (
    event.target !== modal &&
    event.target !== openBtn &&
    !modal.contains(event.target)
  ) {
    modal.style.display = "none";
  }
};

var modals = document.getElementById("reject-popup");
window.onclick = function (event) {
  if (event.target == modals) {
    modals.style.display = "none";
  }
};
//Para evitar el scroll
openModal.addEventListener("click", function (event) {
  event.preventDefault();
  modal.style.display = "block";
});

/*======== CODIGO JAVESECRIPT PARA VER QUE SECCION ESTA VISIBLE ========= */
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-ul-li-a-menu");

  function setActiveLink() {
    let scrollPosition = window.scrollY + 150;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });

    /* 👇 Si vuelve al top → HOME */
    if (window.scrollY < 100) {
      navLinks.forEach((link) => link.classList.remove("active"));
      document.querySelector('a[href="#home"]').classList.add("active");
    }
  }

  window.addEventListener("scroll", setActiveLink);
});
