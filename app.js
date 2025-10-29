// SIMULACIÓN DE API PARA CARRITO 🛍️
const API = {
  // Obtener productos (como si vinieran de servidor)
  getProducts: async () => {
    return [
      { id: 1, name: 'Labial Rosa Intenso 💋', price: 120, img: 'img/img2.jpeg' },
      { id: 2, name: 'Base Mate HD 🪄', price: 230, img: 'img/img3.jpeg' },
      { id: 3, name: 'Set de Brochas 👁️', price: 150, img: 'img/Unknown.jpeg' },
      { id: 4, name: 'Sombra Profesional Glam ✨', price: 180, img: 'img/images.jpeg' }
    ];
  },

  // Guardar carrito
  saveCart: (cart) => {
    localStorage.setItem('cart', JSON.stringify(cart));
  },

  // Obtener carrito guardado
  getCart: () => {
    return JSON.parse(localStorage.getItem('cart')) || [];
  }
};

// Variables
let products = [];
let cart = API.getCart();

// Renderizar Productos
async function renderProducts() {
  products = await API.getProducts();
  const list = document.getElementById('product-list');
  list.innerHTML = '';

  products.forEach(p => {
    list.insertAdjacentHTML('beforeend', `
      <div class="card mb-3 shadow-sm">
        <div class="row g-0">
          <div class="col-4">
            <img src="${p.img}" class="img-fluid product-img" alt="${p.name}">
          </div>
          <div class="col-8">
            <div class="card-body">
              <h5 class="card-title mb-1">${p.name}</h5>
              <p class="card-text mb-2 text-success fw-bold">$${p.price.toFixed(2)} MXN</p>
              <button class="btn btn-danger btn-sm" data-add="${p.id}">Agregar al carrito</button>
            </div>
          </div>
        </div>
      </div>
    `);
  });
}

// Agregar al carrito
function addToCart(id) {
  const prod = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  item ? item.qty++ : cart.push({ ...prod, qty: 1 });
  API.saveCart(cart);
  renderCart();
  bootstrap.Offcanvas.getOrCreateInstance(document.getElementById('offcanvasCart')).show();
}

// Renderizar carrito
function renderCart() {
  const tbody = document.querySelector('#cart-table tbody');
  tbody.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    tbody.insertAdjacentHTML('beforeend', `
      <tr>
        <td>${item.name}</td>
        <td><input type="number" min="1" value="${item.qty}" class="form-control form-control-sm qty-input" data-id="${item.id}"></td>
        <td>$${item.price.toFixed(2)}</td>
        <td>$${subtotal.toFixed(2)}</td>
        <td><button class="btn btn-danger btn-sm" data-remove="${item.id}">&times;</button></td>
      </tr>
    `);
  });

  document.getElementById('cart-total').textContent = 'Total: $' + total.toFixed(2) + ' MXN';
  API.saveCart(cart);
}

// Eventos
document.addEventListener('click', e => {
  if (e.target.dataset.add) addToCart(parseInt(e.target.dataset.add));
  if (e.target.dataset.remove) {
    const id = parseInt(e.target.dataset.remove);
    cart = cart.filter(i => i.id !== id);
    API.saveCart(cart);
    renderCart();
  }
});

document.addEventListener('input', e => {
  if (e.target.classList.contains('qty-input')) {
    const id = parseInt(e.target.dataset.id);
    const qty = Math.max(1, parseInt(e.target.value));
    const item = cart.find(i => i.id === id);
    if (item) {
      item.qty = qty;
      API.saveCart(cart);
      renderCart();
    }
  }
});

// Mostrar botón carrito solo en sección productos
const cartBtn = document.getElementById('cartBtn');
window.addEventListener('scroll', () => {
  const productosSection = document.getElementById('productos');
  const rect = productosSection.getBoundingClientRect();
  cartBtn.style.display = (rect.top < window.innerHeight && rect.bottom > 0) ? 'block' : 'none';
});

// Formulario contacto
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('¡Gracias por tu mensaje! Te contactaremos pronto 💌');
  e.target.reset();
});

// Inicializar
renderProducts();
renderCart();

// Botón: Generar pedido → WhatsApp directo
document.getElementById("btnPedido").addEventListener("click", function () {
    const mensaje = encodeURIComponent("¡Hola! Quiero generar un pedido de maquillaje 💄✨");
    window.open(`https://wa.me/5210000000000?text=${mensaje}`, "_blank");
});

// Botón: Ver precios
document.getElementById("btnPrecios").addEventListener("click", function () {
    alert("Pronto verás una lista con precios actualizados 💸✨");
});

// Botón: Aceptar y continuar
document.getElementById("btnDescuento").addEventListener("click", function () {
    alert("✅ ¡15% de descuento aplicado! Continúa con tu pedido ✨");
});
