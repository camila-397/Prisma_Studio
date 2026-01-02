let header = document.querySelector('header');

window.addEventListener('scroll', function () {
    header.classList.toggle('scrolActive', this.window.scrollY > 0);
})


/** VALIDACION DEL FORMULARIO */

document.getElementById('contactoForm').addEventListener('submit', function (e) {
    let nombre = document.getElementsByName('nombre')[0].value;
    let email = document.getElementsByName('e-mail')[0].value;
    let mensaje = document.getElementsByName('txt')[0].value;
    let esValido = true

    let errorNombre = document.getElementById('nombre-error');
    let errorEmail = document.getElementById('email-error');
    let errorMensaje = document.getElementById('message-error');

    if (nombre == '') {
        esValido = false;
        errorNombre.style.display = 'block';
    }

    if (email == '') {
        esValido = false;
        errorEmail.style.display = 'block';
    }

    if (mensaje == '') {
        esValido = false;
        errorMensaje.style.display = 'block';
    }

    if (!esValido) {
        e.preventDefault();
    }else {
        alert('Gracias por ponerse en contacto con nosotros.');
    }
})