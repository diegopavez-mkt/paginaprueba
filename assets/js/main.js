/* ******* IMPORTANTE *******
// OPCION 1. "evento load" --> (Sirve para cargar 'Toda la página (incluyendo imágenes y estilos) ha cargado.' )
los demas eventos de botones lo podemos poner fuera de este evento.

window.addEventListener('load', (event) => {
    
});

// OPCION 2. "evento DOMContentLoaded" -->(Sirve para cargar los componentes necesarios pero no toma encuenta imagenes o cosas pesadas)
los eventos de botones los podemos poner dentro de este evento.

document.addEventListener('DOMContentLoaded', () => {
    // Tu código aquí
});


// OPCION 3. (mas moderna y la que estoy usando) usar "defer" en la etiqueta () <script src="main.js" defer></script> )
se encarga de cargar todo lo necesario para que este lista la pagina.
OJO: A diferencia de los anteriores la etiqueta <script src="main.js" defer></script> debe de ir dentro del <head></head>
con "defer" NO ES necesario poner los scripts justo antes del cierre del </body>
Pero si uso type="module" no necesito defer por que los de tipo modulo ya venen diferidos.
*/

// ************ Calcular el IMC
// seleccionamos el formulario por su ID
const formulario = document.getElementById('form-imc');

// escuchamos el evento 'submit'
formulario.addEventListener('submit', function(evento) {
    // evitamos que la página se recargue (comportamiento por defecto)
    evento.preventDefault();

    // obtenemos los valores de los inputs usando sus IDs
    const edad = document.getElementById('age').value;
    const peso = document.getElementById('weight').value;
    const estatura = document.getElementById('stature').value;

    // llamamos a la etiqueta que mostrará el resultado
    const resultado = document.querySelector(".span-result");

    // Ejemplo rápido de validación y cálculo:
    if (peso && estatura && edad) {
        const imc = parseFloat(peso) / (parseFloat(estatura) * parseFloat(estatura));
        console.log(`Tu IMC es: ${imc.toFixed(2)}`);

        // resultado según OMS:
        const edadNum = parseInt(edad);
        let oms = ""

        if (edadNum >= 65) {
            // Evaluar con la tabla de Adultos Mayores
            if (imc < 23) oms = "Bajo peso (Adulto Mayor)";
            else if (imc >= 23 && imc < 28) oms = "Peso Normal (Adulto Mayor)";
            else oms = "Sobrepeso (Adulto Mayor)" 
            
        } else if (edadNum >= 18 && edadNum < 65) {
            // Evaluar con la tabla de Adultos Estándar
            if (imc < 18.5) oms = "Bajo peso";
            else if (imc >= 18.5 && imc < 25) oms = "Peso Normal";
            else oms = "Sobrepeso" 
            
        } else {
            oms = "Para menores de 18 años se requiere evaluación pediátrica (Percentiles).";
        }

        // mostrar resultado en pantalla
        resultado.textContent = `${imc.toFixed(2)} - ${oms}`;

        // limpiamos formulario
        formulario.reset();

    } else {
        alert("Por favor, llena todos los campos.");
    }
});

// obtenemos el formulario de subscripcion
const formSub = document.getElementById('form-subscription');

// declaramos el evento submit del formulario
formSub.addEventListener('submit', function(evento) {
    // evitar que pagina se recargue
    evento.preventDefault();

    // obtenemos los valores de los inputs
    const usuario = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();

    if(usuario !== "" && email !== "") {
        alert("TE HAS SUBSCRITO! 😀👌. Nos da mucha alegría. \n Gracias "+usuario)
        
        // habilitar enlace para descargar "regalo" pdf con rutina basica de ejercicios
        const pdf = document.getElementById('gif-pdf');
        
        // mostramos regalo
        pdf.style.visibility = "visible";
    }
    else{
        alert("Debes llenar todo los campos.")
    }

    // limpiamos formulario
    formSub.reset();
});

// ********************************* MAEJO DE CHECKBOX Y CARDS
// 1. Referencias a los elementos del DOM
const galeriaContenedor = document.getElementById('galery-product');
const formularioCheck = document.getElementById('form-checkbox');

let productosData = [];

// 2. Cargar el JSON usando la ruta correcta para Live Server
async function cargarBaseDeDatos() {
    try {
        // Al usar '/' al inicio, le dices a Live Server que busque en la raíz directamente
        const respuesta = await fetch('simulador_data_base.json');
        
        if (!respuesta.ok) {
            throw new Error(`Error al cargar el JSON: ${respuesta.status}`);
        }
        
        const datos = await respuesta.json();
        productosData = datos.galeria;
        
        // Renderizamos todo al principio
        mostrarProductos(productosData);

    } catch (error) {
        console.error("Hubo un problema al obtener los productos:", error);
        galeriaContenedor.innerHTML = "<p>Error al cargar el catálogo de productos. Revisa la consola.</p>";
    }
}

// 3. Función para renderizar las tarjetas
function mostrarProductos(productos) {
    galeriaContenedor.innerHTML = "";

    if (productos.length === 0) {
        galeriaContenedor.innerHTML = "<p>No hay productos en esta categoría.</p>";
        return;
    }

    productos.forEach(producto => {
        const card = document.createElement('div');
        card.classList.add('card');
        
        card.innerHTML = `
            <img src="${producto.url}" alt="${producto.alt}">
            <h5>${producto.nombre}</h5>
        `;
        
        galeriaContenedor.appendChild(card);
    });
}

// 4. Escuchar los cambios en los checkboxes
formularioCheck.addEventListener('change', (e) => {
    const checkboxSeleccionado = e.target;

    // Si el usuario desmarca el checkbox actual, volvemos a marcar "Todo" por defecto
    if (!checkboxSeleccionado.checked) {
        document.getElementById('all-product').checked = true;
        mostrarProductos(productosData);
        return;
    }

    // NUEVA LÓGICA: Desmarcar todos los demás checkboxes
    formularioCheck.querySelectorAll('input[type="checkbox"]').forEach(chk => {
        if (chk !== checkboxSeleccionado) {
            chk.checked = false;
        }
    });

    // Filtrar según el único checkbox que quedó activo
    const categoria = checkboxSeleccionado.value;

    if (categoria === 'all') {
        mostrarProductos(productosData);
    } else {
        const productosFiltrados = productosData.filter(p => p.categoria === categoria);
        mostrarProductos(productosFiltrados);
    }
});

// 5. Arrancar la aplicación
cargarBaseDeDatos();