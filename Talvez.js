const rect = document.getElementById('rect');
const texto = document.getElementById('texto');

function mostrarOcultar(input){
    if(input.checked){
        rect.classList.remove('oculto');
        console.log('Rectángulo mostrado');
    } else {
        rect.classList.add('oculto');
        console.log('Rectángulo oculto');
    }
}

function agregarEliminarTexto(input){
    if(input.checked){
        texto.textContent += ' Estudiante';
        console.log('Texto agregado: Estudiante');
    } else {
        texto.textContent = 'Texto inicial';
        console.log('Texto eliminado');
    }
}

function aplicarEstilo(input){
    if(input.checked){
        rect.classList.add('extra');
        console.log('Estilo aplicado');
    } else {
        rect.classList.remove('extra');
        console.log('Estilo removido');
    }
}

function modoOscuro(input){
    document.body.classList.toggle('oscuro', input.checked);
    console.log('Modo oscuro:', input.checked);
}

function recargar(){
    console.log('Recargando página');
    location.reload();
}

function probarError(){
    try {
        console.log(variableInexistente);
    } catch (e) {
        console.log('Error capturado:', e.message);
    }
}

function validarNombre(){
    const nombreInput = document.getElementById('nombre');
    const nombre = nombreInput.value.trim();
    if(nombre === ''){
        alert('Por favor, escribe tu nombre');
        console.log('Nombre vacío');
        return;
    }
    try {
        if(nombre.length < 3) throw new Error('Nombre muy corto');
        texto.textContent = nombre;;
        console.log('Nombre válido:', nombre);
    } catch (e) {
        alert(e.message);
        console.log('Error de validación:', e.message);
    }
}

let indiceSlide = 0;
const slides = document.querySelectorAll('.slide');

function mostrarSlide(n) {
    indiceSlide = (n + slides.length) % slides.length;
    const contenedor = document.querySelector('.carrusel-contenedor');
    contenedor.style.transform = `translateX(-${indiceSlide * 100}%)`;
    console.log('Slide actual:', indiceSlide);
}

function cambiarSlide(direccion) {
    mostrarSlide(indiceSlide + direccion);
}

setInterval(() => cambiarSlide(1), 4000);

