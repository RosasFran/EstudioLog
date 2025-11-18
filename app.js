const preguntas = document.querySelectorAll('.pregunta_encabezado');
const grande = document.querySelector('.grande');
const punto = document.querySelectorAll('.punto');
const nombre = document.querySelector('#nombre');
const apellido = document.querySelector('#apellido');
const email = document.querySelector('#email');
const asunto = document.querySelector('#asunto');
const mensaje = document.querySelector('#mensaje');
const botonEnviar = document.querySelector('#submit');
const formulario = document.querySelector('#form');
const spinner = document.querySelector('#spinner');

// Carrousel

punto.forEach( (cadaPunto, i) => {
    punto[i].addEventListener('click', () => {
        let posicion = i
        let operacion = posicion * -50;

        grande.style.transform = `translateX(${ operacion }%)`;

        punto.forEach( (cadaPunto, i) => {
            punto[i].classList.remove('activo');
        })
        punto[i].classList.add('activo');
    })
})

// Pregunta y respuestas

preguntas.forEach(pregunta => {
    pregunta.addEventListener('click', () => {
        removerClaseActivo();
        pregunta.nextElementSibling.classList.add('activo');
    });
})

function removerClaseActivo() {
    preguntas.forEach((pregunta) => {
        pregunta.nextElementSibling.classList.remove('activo');
    });
}



const datos = {
    nombre: '',
    apellido: '',
    email: '',
    asunto: '',
    mensaje: ''
}

nombre.addEventListener('input', validarCampos);
apellido.addEventListener('input', validarCampos);
email.addEventListener('input', validarCampos);
asunto.addEventListener('input', validarCampos);
mensaje.addEventListener('input', validarCampos);
formulario.addEventListener('submit', enviarEmail);

// Validacón Email

function validarCampos(e) {
    removerAlerta(e.target.parentElement);
    if(e.target.value.trim() === '') {
        alerta(`El campo ${e.target.id} es obligatorio`, e.target.parentElement);
        datos[e.target.name] = '';
        comprobarEmail()
        return;
    }
    if(e.target.id === 'email'  && !validar(e.target.value)) {
        alerta('El email no es válido', e.target.parentElement);
        datos[e.target.name] = '';
        comprobarEmail()
        return;
    }
    datos[e.target.name] = e.target.value.trim();
    
}

function alerta(mensaje, referencia) {
    const error_mens = document.createElement('P');
    error_mens.textContent = mensaje;
    error_mens.classList.add('error');
    referencia.appendChild(error_mens);
}

function removerAlerta(referencia) {
    const alertaError = referencia.querySelector('.error');
    if(alertaError) {
        alertaError.remove();
    }
    comprobarEmail();
}

function validar(email) {
    const regex =  /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/ ;
    const resultado = regex.test(email);
    return resultado;
}

function comprobarEmail() {
    if(Object.values(datos).includes('')) {
        botonEnviar.disabled = true;
        return;
    }
    botonEnviar.disabled = false;
}

function enviarEmail(e) {
    e.preventDefault();

    spinner.classList.remove('hidden');
    spinner.classList.add('flex');

    setTimeout(() => {
        spinner.classList.remove('flex');
        spinner.classList.add('hidden');

        const mensajeExito = document.createElement('P');
        mensajeExito.textContent = 'Mensaje enviado correctamente';
        mensajeExito.classList.add('mensaje-exito');

        formulario.appendChild(mensajeExito);

        setTimeout(() => {
            mensajeExito.remove();
        }, 3000);

        formulario.reset();

        botonEnviar.disabled = true;
    }, 3000);
}