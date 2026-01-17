
    // Definimos la función para que reciba el elemento (sin seleccionarlo dentro) y agregamos el parámetro 'color' con el valor 'green' por defecto

    const pintar = function(elemento, color = 'green') {
    elemento.style.backgroundColor = color;

    }

    // Se crea la variable ele para capturar o  buscar en el documento el elemento con ese ID específico y lo asigna a ele.
    const ele = document.getElementById("ele1");

    // Llamamos a la función al cargar para que inicie en verde
    pintar(ele);


   // Usamos una función anónima para pasar el elemento y el color 'yellow'
    ele.addEventListener("click", function() {
        pintar(ele, 'yellow');
    })






