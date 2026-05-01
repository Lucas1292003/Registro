const formulario = document.getElementById('formulario');
const inputs = document.querySelectorAll('#formulario input');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    validarFormulario();
})


function validarFormulario(){
    let esValido = true;

    document.querySelectorAll('.mensajeError').forEach(error => error.textContent = '');
    
    const panelExito = document.querySelector('.exito');
    if (panelExito) {
        panelExito.style.display = 'none';
    }

    let apellido = inputs[0].value.trim();
    let nombre = inputs[1].value.trim();
    let dni = inputs[2].value.trim();
    let email = inputs[3].value.trim();
    
    if (apellido === ""){
        mostrarError("errorApellido", "El apellido no puede estar vacío")
        esValido = false;
    } else if (!validarTexto(apellido)){
        mostrarError("errorApellido", "El apellido solo puede contener letras");
        esValido = false;
    }

    if (nombre === ""){
        mostrarError("errorNombre", "El nombre no puede estar vacío");
        esValido = false;
    } else if (!validarTexto(nombre)){
        mostrarError("errorNombre", "El nombre solo puede contener letras");
        esValido = false;
    }

    if (dni === ""){
        mostrarError("errorDni", "El DNI no puede estar vacío");
        esValido = false;
    } else if (!validarDni(dni)){
        mostrarError("errorDni", "El DNI solo puede contener numeros");
        esValido = false;
    }
    
    if (email === ""){
        mostrarError("errorEmail", "El email no puede estar vacío");
        esValido = false;
    } else if (!validarEmail(email)){
        mostrarError("errorEmail", "El email no es valido");
        esValido = false;
    }
    
    if (esValido) {
        registrar();
    }
}

function registrar() {
    formulario.style.display = 'none';

    const panelExito = document.querySelector('.exito');
    if (panelExito) {

        let apellido = inputs[0].value.trim();
        let nombre = inputs[1].value.trim();
        let dni = inputs[2].value.trim();
        let email = inputs[3].value.trim();

        document.getElementById('resumenDatos').innerHTML = 
            `<strong>Nombre:</strong> ${nombre} ${apellido}<br>
             <strong>DNI:</strong> ${dni}<br>
             <strong>Email:</strong> ${email}`;

        panelExito.style.display = 'block';
    }
}

function reiniciar() {
    formulario.reset();
    formulario.style.display = 'block';
    
    const panelExito = document.querySelector('.exito');
    if (panelExito) {
        panelExito.style.display = 'none';
    }
}

function mostrarError(idElemento, mensaje) {
    const span = document.getElementById(idElemento);
    span.textContent = mensaje;
    span.style.display = 'block';
}


function validarTexto(texto) {
    const regex = /^[a-zA-ZÀ-ÿ\s]+$/;
    return regex.test(texto);
}

function validarDni(dni) {
    const regex = /^\d{7,8}$/;
    return regex.test(dni);
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
