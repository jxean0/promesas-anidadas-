const users = [
  { id: 1, name: "Laura Gómez",     email: "laura@email.com",     city: "Medellín"     },
  { id: 2, name: "Carlos Ruiz",      email: "carlos@email.com",    city: "Bogotá"       },
  { id: 3, name: "Sofía Martínez",   email: "sofia@email.com",     city: "Cali"         },
  { id: 4, name: "Andrés López",     email: "andres@email.com",    city: "Barranquilla" },
  { id: 5, name: "Valentina Torres", email: "valentina@email.com", city: "Cartagena"    },
];

const products = [
  { id: 101, userId: 1, name: "Laptop",              price: 3500, status: "Enviado"    },
  { id: 102, userId: 1, name: "Mouse Gamer",         price: 150,  status: "Entregado"  },
  { id: 103, userId: 2, name: "Teclado Mecánico",    price: 280,  status: "En proceso" },
  { id: 104, userId: 3, name: "Monitor 24 pulgadas", price: 900,  status: "Entregado"  },
  { id: 105, userId: 3, name: "Base Refrigerante",   price: 120,  status: "Enviado"    },
  { id: 106, userId: 4, name: "Audífonos Bluetooth", price: 200,  status: "Cancelado"  },
];
let area = document.getElementById("contenedor");
let boton = document.getElementById("boton");

function buscarUsuario(id) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      let encontrado = users.find(function(u) {
        return u.id === Number(id);
      });
      if (encontrado) {
        resolve(encontrado);
      } else {
        reject("No se encontro un usuario con ese ID");
      }
    }, 1000 + Math.random() * 1000);
  });
}

function buscarPedidos(userId) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      let pedidos = products.filter(function(p) {
        return p.userId === userId;
      });
      if (pedidos.length > 0) {
        resolve(pedidos);
      } else {
        reject("Este usuario no tiene pedidos");
      }
    }, 1000 + Math.random() * 1000);
  });
}

function buscarUltimoPedido(pedidos) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      let ultimo = pedidos[pedidos.length - 1];
      if (ultimo) {
        resolve(ultimo);
      } else {
        reject("No se pudo obtener el ultimo pedido");
      }
    }, 1000 + Math.random() * 1000);
  });
}

function mostrarCargando(msg) {
  let p = document.createElement("p");
  p.id = "cargando";
  p.className = "cargando";
  p.textContent = msg;
  area.appendChild(p);
}

function quitarCargando() {
  let el = document.getElementById("cargando");
  if (el) el.remove();
}

function mostrarError(msg) {
  quitarCargando();
  let p = document.createElement("p");
  p.className = "error";
  p.textContent = msg;
  area.appendChild(p);
}

function mostrarUsuario(usuario) {
  quitarCargando();
  let tpl   = document.getElementById("plantilla1");
  let clone = tpl.content.cloneNode(true);
  clone.getElementById("nombre1").textContent = usuario.name;
  clone.getElementById("email1").textContent  = usuario.email;
  clone.getElementById("ciudad1").textContent = usuario.city;
  area.appendChild(clone);
}

function mostrarPedidos(pedidos) {
  quitarCargando();
  let tpl   = document.getElementById("plantilla2");
  let clone = tpl.content.cloneNode(true);
  let lista = clone.getElementById("lista");

  for (let i = 0; i < pedidos.length; i++) {
    let tplFila = document.getElementById("plantilla3");
    let fila    = tplFila.content.cloneNode(true);
    fila.getElementById("nombre2").textContent = pedidos[i].name;
    fila.getElementById("precio2").textContent = pedidos[i].price;
    fila.getElementById("estado2").textContent = pedidos[i].status;
    lista.appendChild(fila);
  }

  area.appendChild(clone);
}

function mostrarUltimoPedido(pedido) {
  quitarCargando();
  let tpl   = document.getElementById("plantilla4");
  let clone = tpl.content.cloneNode(true);
  clone.getElementById("nombre3").textContent = pedido.name;
  clone.getElementById("precio3").textContent = pedido.price;
  clone.getElementById("estado3").textContent = pedido.status;
  area.appendChild(clone);
}

function setStep(id, estado) {
  document.getElementById(id).className = "step " + estado;
}

boton.addEventListener("click", function() {
  let id = document.getElementById("campo").value.trim();

  if (id === "") {
    alert("Por favor ingresa un ID");
    return;
  }

  boton.disabled = true;
  area.innerHTML = "";
  document.getElementById("paso1").className = "step";
  document.getElementById("paso2").className = "step";
  document.getElementById("paso3").className = "step";

  setStep("paso1", "activo");
  mostrarCargando("Buscando usuario...");

  buscarUsuario(id)
    .then(function(usuario) {
      setStep("paso1", "listo");
      mostrarUsuario(usuario);
      setStep("paso2", "activo");
      mostrarCargando("Cargando pedidos...");
      return buscarPedidos(usuario.id);
    })
    .then(function(pedidos) {
      setStep("paso2", "listo");
      mostrarPedidos(pedidos);
      setStep("paso3", "activo");
      mostrarCargando("Obteniendo ultimo pedido...");
      return buscarUltimoPedido(pedidos);
    })
    .then(function(ultimo) {
      setStep("paso3", "listo");
      mostrarUltimoPedido(ultimo);
    })
    .catch(function(error) {
      document.getElementById("paso1").className = "step";
      document.getElementById("paso2").className = "step";
      document.getElementById("paso3").className = "step";
      mostrarError(error);
    })
    .finally(function() {
      boton.disabled = false;
    });
});