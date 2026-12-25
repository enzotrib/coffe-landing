document.addEventListener('DOMContentLoaded', function () {

    // --- MANEJO DEL CAMPO DE FECHA ---
    const dateInput = document.getElementById('date-input');
    if (dateInput) {
        dateInput.addEventListener('focus', function () {
            // Al hacer clic, cambia el tipo a 'date' para mostrar el calendario
            this.type = 'date';
        });

        dateInput.addEventListener('blur', function () {
            // Cuando se quita el foco, si no se ha seleccionado ninguna fecha,
            // vuelve a ser de tipo 'text' para mostrar el placeholder "MM/DD/YY".
            if (!this.value) {
                this.type = 'text';
            }
        });
    }

    // --- ENVÍO DEL FORMULARIO ---
    // Sin envío a n8n: solo se muestra un mensaje de confirmación.
    const form = document.getElementById('booking-form');
    if (!form) return;

    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        formMessage.textContent = '¡Gracias por tu reserva! Nos vemos pronto en Brocele Cafe ☕';
        formMessage.classList.add('form-message--success');
        form.reset();
        if (dateInput) {
            dateInput.type = 'text';
        }
    });
});
