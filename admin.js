const USER="admin"
const PASS="1234"

const loginPanel = document.getElementById("login-panel")
const adminPanel = document.getElementById("admin-panel")

const tagSelect = document.getElementById("tag-select")

const listaFiltros = document.getElementById("lista-filtros")

let productos = JSON.parse(localStorage.getItem("productos")) || []
let filtros = JSON.parse(localStorage.getItem("filtros")) || ["general"]



function cargarFiltros(){

tagSelect.innerHTML=""

filtros.forEach(f=>{

const option=document.createElement("option")

option.value=f
option.textContent=f

tagSelect.appendChild(option)

})

renderFiltros()

}



function renderFiltros(){

listaFiltros.innerHTML=""

filtros.forEach((f,index)=>{

const div=document.createElement("div")

div.className="filtro-item"

div.innerHTML=`

<span>${f}</span>

<button onclick="eliminarFiltro(${index})">❌</button>

`

listaFiltros.appendChild(div)

})

}



function eliminarFiltro(index){

const nombreFiltro = filtros[index]

const usado = productos.some(p => p.tag === nombreFiltro)

if(usado){

alert("No podés borrar este filtro porque hay stickers usando ese filtro")

return

}

filtros.splice(index,1)

localStorage.setItem("filtros",JSON.stringify(filtros))

cargarFiltros()

}



function login(){

const user=document.getElementById("user").value
const pass=document.getElementById("pass").value

if(user===USER && pass===PASS){

loginPanel.style.display="none"
adminPanel.style.display="flex"

}else{

document.getElementById("login-error").innerText="Login incorrecto"

}

}



function subirSticker() {
    const imagen = document.getElementById("imagen").value; // Ahora es un URL
    const nombre = document.getElementById("nombre").value;
    const tag = tagSelect.value;

    if (!imagen || !nombre) return alert("Completa los campos");

    // Agregar el nuevo sticker al array de productos
    productos.push({
        imagen: imagen, // Usamos el URL directamente
        nombre: nombre,
        tag: tag,
    });

    // Guardar en localStorage
    localStorage.setItem("productos", JSON.stringify(productos));

    alert("Sticker agregado");
    renderStickers();
}



function agregarFiltro(){

const nombre=document.getElementById("nuevo-filtro").value

if(!nombre) return

if(filtros.includes(nombre)){

alert("Ese filtro ya existe")

return

}

filtros.push(nombre)

localStorage.setItem("filtros",JSON.stringify(filtros))

document.getElementById("nuevo-filtro").value=""

cargarFiltros()

}



cargarFiltros()

/* MOSTRAR STICKERS */

function renderStickers(){

const lista = document.getElementById("lista-stickers")

if(!lista) return

lista.innerHTML=""

productos.forEach((p,index)=>{

const div=document.createElement("div")

div.className="sticker-admin"

div.innerHTML=`

<div class="sticker-info">

<img src="${p.imagen}">
<span>${p.nombre}</span>

</div>

<button onclick="eliminarSticker(${index})">❌</button>

`

lista.appendChild(div)

})

}



/* ELIMINAR STICKER */

function eliminarSticker(index){

productos.splice(index,1)

localStorage.setItem("productos",JSON.stringify(productos))

renderStickers()

}



/* CARGAR STICKERS AL ENTRAR */

setTimeout(()=>{

renderStickers()

},200)