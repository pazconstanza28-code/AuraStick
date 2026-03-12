// carrito global
let carrito = JSON.parse(localStorage.getItem("carrito")) || {}

const cartBtn = document.getElementById("cart-btn")
const cart = document.getElementById("cart")
const cartItems = document.getElementById("cart-items")

// abrir cerrar carrito
if (cartBtn && cart) {

cartBtn.addEventListener("click", () => {

if (cart.style.display === "block") {
cart.style.display = "none"
} else {
cart.style.display = "block"
}

})

}

// guardar carrito
function guardarCarrito() {

localStorage.setItem("carrito", JSON.stringify(carrito))

}

// actualizar carrito visual
function actualizarCarrito() {

if (!cartItems) return

cartItems.innerHTML = ""

for (let key in carrito) {

const item = carrito[key]

const li = document.createElement("li")

li.className = "cart-item"

li.innerHTML = `
<img src="${item.imagen}">
<span class="cart-cantidad">x${item.cantidad}</span>
`

cartItems.appendChild(li)

}

}

// cargar carrito al abrir página
actualizarCarrito()