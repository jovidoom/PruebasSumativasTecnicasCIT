

const examConfig = {
  electronica: {
    name: "Electrónica Industrial",
    levels: {
      decimo: {
        name: "Décimo",
        subareas: [
          { name: "TICs", icon: "bi-pc-display", url: "https://forms.cloud.microsoft/r/uEnnKX1Pwt?origin=lprLink" },
          { name: "Instalaciones eléctricas", icon: "bi-lightning-charge", url: "https://forms.cloud.microsoft/r/H0Twx2f6J8?origin=lprLink" },
          { name: "Semiconductores", icon: "bi-cpu", url: "https://forms.cloud.microsoft/r/RgLE8JkZac?origin=lprLink" }
        ]
      },
      undecimo: {
        name: "Undécimo",
        subareas: [
          { name: "Electrónica Analógica", icon: "bi-broadcast-pin", url: "https://forms.cloud.microsoft/r/JPqQRShHRa?origin=lprLink" },
          { name: "Automatismo Industrial", icon: "bi-gear-wide-connected", url: "https://forms.cloud.microsoft/r/aKhALFCpiv?origin=lprLink" },
          { name: "Electrónica Digital", icon: "bi-motherboard", url: "https://forms.cloud.microsoft/r/12gD3W4vc5?origin=lprLink" },
          { name: "Emprendimiento", icon: "bi-lightbulb", url: "https://forms.cloud.microsoft/r/ZtkYbYhKny?origin=lprLink" }
        ]
      }
    }
  },

  ia: {
    name: "Inteligencia Artificial",
    levels: {
      decimo: {
        name: "Décimo",
        subareas: [
          { name: "TICs", icon: "bi-pc-display", url: "" },
          { name: "Fundamentos matemáticos para inteligencia artificial", icon: "bi-calculator", url: "" },
          { name: "Introducción a la inteligencia artificial y redes de dispositivos", icon: "bi-robot", url: "" },
          { name: "Programación", icon: "bi-code-slash", url: "" }
        ]
      },
      undecimo: {
        name: "Undécimo",
        subareas: [
          { name: "Programación", icon: "bi-code-slash", url: "https://forms.cloud.microsoft/r/BXyvyeM63d?origin=lprLink" },
          { name: "Introducción a la inteligencia artificial y redes de dispositivos", icon: "bi-robot", url: "" },
          { name: "Bases de Datos", icon: "bi-database", url: "" },
          { name: "Emprendimiento", icon: "bi-lightbulb", url: "" }
        ]
      }
    }
  },

  logistica: {
    name: "Administración, Logística y Distribución",
    levels: {
      decimo: {
        name: "Décimo",
        subareas: [
          { name: "Compras", icon: "bi-cart-check", url: "" },
          { name: "Importaciones y Exportaciones", icon: "bi-globe2", url: "" },
          { name: "Logística", icon: "bi-truck", url: "" }
        ]
      },
      undecimo: {
        name: "Undécimo",
        subareas: [
          { name: "Logística", icon: "bi-truck", url: "" },
          { name: "Administración de Inventarios", icon: "bi-box-seam", url: "" },
          { name: "Operaciones de manufactura", icon: "bi-buildings", url: "" },
          { name: "Emprendimiento", icon: "bi-lightbulb", url: "" }
        ]
      }
    }
  },

  calidad: {
    name: "Gestión de Calidad",
    levels: {
      decimo: {
        name: "Décimo",
        subareas: [
          { name: "Control y garantía de calidad", icon: "bi-check2-circle", url: "" },
          { name: "Sistemas modernos de manufactura, control y calidad", icon: "bi-gear-wide-connected", url: "" }
        ]
      },
      undecimo: {
        name: "Undécimo",
        subareas: [
          { name: "Sistemas modernos de manufactura, control y calidad", icon: "bi-gear-wide-connected", url: "" },
          { name: "Diagnóstico industrial", icon: "bi-clipboard-data", url: "" }
        ]
      }
    }
  },

  ciberseguridad: {
    name: "Ciberseguridad",
    levels: {
      decimo: {
        name: "Décimo",
        sections: [
          {
            name: "10-A",
            subareas: [
              { name: "TICs", icon: "bi-pc-display", url: "" },
              { name: "Programación y prueba de la seguridad del software", icon: "bi-code-slash", url: "" },
              { name: "Operaciones ciberseguras", icon: "bi-shield-lock", url: "" }
            ]
          },
          {
            name: "10-B",
            subareas: [
              { name: "TICs", icon: "bi-pc-display", url: "" },
              { name: "Programación y prueba de la seguridad del software", icon: "bi-code-slash", url: "" },
              { name: "Operaciones ciberseguras", icon: "bi-shield-lock", url: "" }
            ]
          }
        ]
      },
      undecimo: {
        name: "Undécimo",
        sections: [
          {
            name: "11-A",
            subareas: [
              { name: "Programación y prueba de la seguridad del software", icon: "bi-code-slash", url: "https://forms.cloud.microsoft/r/CDt0G9P176?origin=lprLink" },
              { name: "Operaciones ciberseguras", icon: "bi-shield-lock", url: "https://forms.cloud.microsoft/r/bynbTL2hZa?origin=lprLink" },
              { name: "Emprendimiento", icon: "bi-lightbulb", url: "" }
            ]
          },
          {
            name: "11-C",
            subareas: [
              { name: "Programación y prueba de la seguridad del software", icon: "bi-code-slash", url: "https://forms.cloud.microsoft/r/EfLeW87TE3?origin=lprLink" },
              { name: "Operaciones ciberseguras", icon: "bi-shield-lock", url: "https://forms.cloud.microsoft/r/S0GiZ1FgaC?origin=lprLink" },
              { name: "Emprendimiento", icon: "bi-lightbulb", url: "https://forms.cloud.microsoft/r/6hjETAaH9v?origin=lprLink" }
            ]
          }
        ]
      }
    }
  },

  disenoDigital: {
    name: "Diseño y Desarrollo Digital",
    levels: {
      undecimo: {
        name: "Undécimo",
        subareas: [
          { name: "Programación", icon: "bi-code-slash", url: "https://forms.cloud.microsoft/r/3xcXuQPRg7?origin=lprLink" },
          { name: "Técnicas para diseño publicitario", icon: "bi-megaphone", url: "" },
          { name: "Emprendimiento", icon: "bi-lightbulb", url: "https://forms.cloud.microsoft/r/4xVuC4mi9E?origin=lprLink" }
        ]
      }
    }
  },

  movil: {
    name: "Desarrollo de Aplicaciones Móviles",
    levels: {
      decimo: {
        name: "Décimo",
        subareas: [
          { name: "TICs", icon: "bi-pc-display", url: "" },
          { name: "Desarrollo de aplicaciones móviles y bases de datos", icon: "bi-phone", url: "" },
          { name: "Soporte y seguridad de aplicaciones móviles", icon: "bi-shield-check", url: "" }
        ]
      },
      undecimo: {
        name: "Undécimo",
        subareas: [
          { name: "Desarrollo de aplicaciones móviles y bases de datos", icon: "bi-phone", url: "https://forms.cloud.microsoft/r/cT3G4mkXzd?origin=lprLink" },
          { name: "Soporte y seguridad de aplicaciones móviles", icon: "bi-shield-check", url: "https://forms.cloud.microsoft/r/DTY7Zz5VeU?origin=lprLink" },
          { name: "Emprendimiento", icon: "bi-lightbulb", url: "" }
        ]
      }
    }
  },

  disenoGrafico: {
    name: "Diseño Gráfico y Multimedia",
    levels: {
      decimo: {
        name: "Décimo",
        sections: [
          {
            name: "10-A",
            subareas: [
              { name: "Principios y técnicas de diseño gráfico", icon: "bi-brush", url: "" },
              { name: "Diseño gráfico digital", icon: "bi-vector-pen", url: "" },
              { name: "Diseño de la Imagen", icon: "bi-image", url: "" },
              { name: "TICs", icon: "bi-pc-display", url: "" }
            ]
          },
          {
            name: "10-D",
            subareas: [
              { name: "Principios y técnicas de diseño gráfico", icon: "bi-brush", url: "" },
              { name: "Diseño gráfico digital", icon: "bi-vector-pen", url: "" },
              { name: "Diseño de la Imagen", icon: "bi-image", url: "" },
              { name: "TICs", icon: "bi-pc-display", url: "" }
            ]
          }
        ]
      },
      undecimo: {
        name: "Undécimo",
        subareas: [
          { name: "Principios y técnicas de diseño gráfico", icon: "bi-brush", url: "" },
          { name: "Diseño gráfico digital", icon: "bi-vector-pen", url: "" },
          { name: "Emprendimiento", icon: "bi-lightbulb", url: "" },
          { name: "Multimedia e Impresión para diseño", icon: "bi-printer", url: "" }
        ]
      }
    }
  }
};
