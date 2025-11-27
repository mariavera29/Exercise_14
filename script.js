document.addEventListener('DOMContentLoaded', () => {
    // Definiciones y comprobaciones (ya incluidas en el paso anterior)
    if (typeof luxon === 'undefined' || typeof flatpickr === 'undefined') {
        console.error("Error: Las librerías Luxon o Flatpickr no están cargadas. Revisa los scripts CDN en tu HTML.");
        return;
    }

    const form = document.getElementById('age-form');
    const dateInput = document.getElementById('birth-date');
    const resultDisplay = document.getElementById('result');
    const DateTime = luxon.DateTime;

    // 1. Inicializar el Datepicker (Flatpickr)
    flatpickr(dateInput, {
        dateFormat: "d/m/Y", // Formato DD/MM/YYYY
        maxDate: "today", 
        defaultDate: dateInput.value,
    });

    // Función principal para calcular y mostrar la edad
    const calculateAndDisplayAge = (birthDateString) => {
        // 2. Conversión de Fecha con Luxon (d/M/yyyy)
        // El formato 'd/M/yyyy' lee día, mes y año de cuatro dígitos.
        const birthDate = DateTime.fromFormat(birthDateString, 'd/M/yyyy');
        
        // 3. Validación de la Fecha
        if (!birthDate.isValid) {
            resultDisplay.textContent = 'Error: Por favor, ingrese una fecha de nacimiento válida (DD/MM/YYYY).';
            resultDisplay.style.color = 'red';
            return;
        }

        const now = DateTime.now();

        // 4. Validación adicional: No puede ser fecha futura
        if (birthDate > now) {
            resultDisplay.textContent = 'Error: La fecha de nacimiento no puede ser futura.';
            resultDisplay.style.color = 'red';
            return;
        }

        // 5. Cálculo de la Edad Exacta
        const diff = now.diff(birthDate, ['years', 'months']).toObject();

        const years = Math.floor(diff.years);
        const months = Math.floor(diff.months);

        // 6. Mostrar el Resultado (siguiendo la maqueta)
        let resultMessage = `You are ${years} years ${months} months old`;
        
        resultDisplay.textContent = resultMessage;
        resultDisplay.style.color = '#333';
    };

    // 7. Manejar el envío del formulario (aquí se lee el valor actualizado)
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        
        // Leemos el valor actual del input (el valor que Flatpickr actualizó)
        const birthDateString = dateInput.value; 
        
        calculateAndDisplayAge(birthDateString);
    });
    
    // 8. Calcular el resultado inicial al cargar la página (para el estado por defecto)
    calculateAndDisplayAge(dateInput.value);
});