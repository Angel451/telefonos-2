// 1. BASE DE DATOS DE PRODUCTOS (Array de Objetos)
const productsData = [
    {
        id: 1,
        name: "CyberHeadset V2",
        category: "Audio",
        price: 150.00,
        image: "🎧" 
    },
    {
        id: 2,
        name: "Neon Keyboard 60%",
        category: "Periféricos",
        price: 89.99,
        image: "⌨️"
    },
    {
        id: 3,
        name: "Ultra Mouse Wireless",
        category: "Gaming",
        price: 55.50,
        image: "🖱️"
    },
    {
        id: 4,
        name: "Monitor OLED 27\"",
        category: "Pantallas",
        price: 340.00,
        image: "🖥️"
    },
    {
        id: 5,
        name: "Drone X-Pro",
        category: "Gadgets",
        price: 499.00,
        image: "🚁"
    },
    {
        id: 6,
        name: "VR Glasses 360",
        category: "VR/AR",
        price: 299.00,
        image: "👓"
    }
];

// 2. SELECCIÓN DE ELEMENTOS DEL DOM
const productsContainer = document.getElementById('products-container');
const cartCountElement = document.getElementById('cart-count');
const toastElement = document.getElementById('toast');

let cartItems = 0;

// 3. FUNCIÓN PARA CARGAR PRODUCTOS EN EL HTML
function loadProducts() {
    // Limpiamos el contenedor por si acaso
    productsContainer.innerHTML = '';

    productsData.forEach(product => {
        // Crear el elemento div para la tarjeta
        const card = document.createElement('div');
        card.classList.add('product-card');

        // Insertar el HTML interno de la tarjeta
        card.innerHTML = `
            <div class="card-image">${product.image}</div>
            <div class="card-content">
                <span class="card-cat">${product.category}</span>
                <h3 class="card-title">${product.name}</h3>
                <div class="card-price">$${product.price.toFixed(2)}</div>
                <button class="btn-add" onclick="addToCart('${product.name}')">
                    Agregar al Carrito
                </button>
            </div>
        `;

        // Agregar la tarjeta al contenedor principal
        productsContainer.appendChild(card);
    });
}

// 4. FUNCIÓN AGREGAR AL CARRITO
function addToCart(productName) {
    // Aumentar contador
    cartItems++;
    cartCountElement.innerText = cartItems;

    // Efecto visual en el icono del carrito
    const cartIcon = document.querySelector('.cart-container');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);

    // Mostrar notificación
    showToast(`Has agregado: ${productName}`);
}

// 5. FUNCIÓN DE NOTIFICACIÓN (TOAST)
function showToast(message) {
    const toastMsg = toastElement.querySelector('.toast-message');
    toastMsg.innerText = message;
    
    toastElement.classList.add('show');

    // Ocultar después de 3 segundos
    setTimeout(() => {
        toastElement.classList.remove('show');
    }, 3000);
}

// 6. INICIALIZAR LA APP CUANDO CARGUE LA PÁGINA
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});