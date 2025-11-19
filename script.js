document.addEventListener('DOMContentLoaded', () => {
    let manecillaHora = document.querySelector('.manecilla-hora');
    let manecillaMinuto = document.querySelector('.manecilla-minuto');
    let manecillaSegundo = document.querySelector('.manecilla-segundo');
    let reloj = document.querySelector('.reloj'); // Obtener el contenedor del reloj



    function actualizarReloj() {
        let ahora = new Date();
        let segundos = ahora.getSeconds();
        let minutos = ahora.getMinutes();
        let horas = ahora.getHours();

        // Calcular grados de rotación
        // 360 grados / 60 segundos = 6 grados por segundo
        let gradosSegundo = (segundos / 60) * 360;
        // 360 grados / 60 minutos = 6 grados por minuto
        // Añadir contribución de segundos: (segundos / 60) * 6 grados
        let gradosMinuto = (minutos / 60) * 360 + (segundos / 60) * 6;
        // 360 grados / 12 horas = 30 grados por hora
        // Añadir contribución de minutos: (minutos / 60) * 30 grados
        let gradosHora = (horas / 12) * 360 + (minutos / 60) * 30;

        // Aplicar rotaciones
        manecillaSegundo.style.transform = `rotate(${gradosSegundo}deg)`;
        manecillaMinuto.style.transform = `rotate(${gradosMinuto}deg)`;
        manecillaHora.style.transform = `rotate(${gradosHora}deg)`;
    }

    // Actualizar el reloj cada segundo
    setInterval(actualizarReloj, 1000);

    // Establecer la posición inicial del reloj inmediatamente
    actualizarReloj();
});
