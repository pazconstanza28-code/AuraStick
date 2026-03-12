const grid = document.getElementById("catalogo-grid")
const buscador = document.getElementById("search-input")

const filtroBtn = document.getElementById("filtro-btn")
const filtroDropdown = document.getElementById("filtro-dropdown")

let productos = JSON.parse(localStorage.getItem("productos")) || []
let filtros = JSON.parse(localStorage.getItem("filtros")) || []

let filtroActual = "todos"


/* CREAR MENU DE FILTROS */

function crearFiltros(){

filtroDropdown.innerHTML = ""

const btnTodos = document.createElement("button")
btnTodos.textContent = "Todos"

btnTodos.onclick = () => {

filtroActual = "todos"
actualizarCatalogo()

filtroDropdown.style.display = "none"

}

filtroDropdown.appendChild(btnTodos)


filtros.forEach(tag => {

const btn = document.createElement("button")

btn.textContent = tag

btn.onclick = () => {

filtroActual = tag
actualizarCatalogo()

filtroDropdown.style.display = "none"

}

filtroDropdown.appendChild(btn)

})

}


/* ABRIR CERRAR MENU FILTROS */

filtroBtn.addEventListener("click", () => {

if(filtroDropdown.style.display === "flex"){

filtroDropdown.style.display = "none"

}else{

filtroDropdown.style.display = "flex"

}

})


/* ACTUALIZAR CATALOGO */

function actualizarCatalogo(){

grid.innerHTML = ""

const texto = buscador.value.toLowerCase()

productos.forEach((prod,index) => {

const coincideBusqueda =
prod.nombre.toLowerCase().includes(texto)

const coincideFiltro =
filtroActual === "todos" || prod.tag === filtroActual

if(coincideBusqueda && coincideFiltro){

const div = document.createElement("div")

div.className = "producto"

div.innerHTML = `

<img src="${prod.imagen}">
<p class="nombre-sticker">${prod.nombre}</p>

<div class="producto-controls">

<button class="menos">−</button>
<span class="cantidad">0</span>
<button class="mas">+</button>

</div>

`

grid.appendChild(div)

div.dataset.index = index

}

})

activarControles()

}


/* CONTROLES + - */

function activarControles(){

const productosDOM = document.querySelectorAll(".producto")

productosDOM.forEach(producto => {

const index = producto.dataset.index

const mas = producto.querySelector(".mas")
const menos = producto.querySelector(".menos")
const cantidad = producto.querySelector(".cantidad")

let valor = carrito[index] ? carrito[index].cantidad : 0

cantidad.textContent = valor


mas.addEventListener("click", () => {

valor++

cantidad.textContent = valor

carrito[index] = {

imagen: productos[index].imagen,
nombre: productos[index].nombre,
cantidad: valor

}

guardarCarrito()
actualizarCarrito()

})


menos.addEventListener("click", () => {

if(valor > 0){

valor--

cantidad.textContent = valor

if(valor === 0){

delete carrito[index]

}else{

carrito[index].cantidad = valor

}

guardarCarrito()
actualizarCarrito()

}

})

})

}


/* BUSCADOR */

buscador.addEventListener("input", () => {

actualizarCatalogo()

})


/* INICIO */

crearFiltros()
actualizarCatalogo()