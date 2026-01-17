
// -----------  script para cambiar color de los divs al hacer click  ----------------


    // Definimos la función para que reciba el elemento (sin seleccionarlo dentro) y agregamos el parámetro 'color' con el valor 'green' por defect0

    const pintar = function(elemento, color) {
    elemento.style.backgroundColor = color;
    }


    // Se crea la variable ele para capturar o  buscar en el documento el elemento con ese ID específico y lo asigna a ele.
    const div1 = document.getElementById("div-azul");
    const div2 = document.getElementById("div-rojo");
    const div3 = document.getElementById("div-verde");
    const div4 = document.getElementById("div-amarillo");


   // Usamos una función anónima para pasar el elemento y el color 'black'
    div1.addEventListener("click", function() {
        pintar(div1, 'black');
        
    })

     div2.addEventListener("click", function() {
        pintar(div2, 'black');  
    })

     div3.addEventListener("click", function() {
        pintar(div3, 'black');
        
    })

     div4.addEventListener("click", function() {
        pintar(div4, 'black');
        
    })





    // ----------------   script para cambiar color con teclas  -------------------


    function cambiarColor(elemento, color) {
        elemento.style.backgroundColor = color;

    }

      const elemento = document.getElementById("key");



    document.addEventListener("keydown", function(event) {

        if (event.key ===  "a" || event.key === "A") {
            cambiarColor(elemento, 'pink');
        }

        
        if (event.key ===  "s" || event.key === "S") {
            cambiarColor(elemento, 'orange');
        }

        
        if (event.key ===  "d" || event.key === "D") {
            cambiarColor(elemento, 'skyblue');
        }


    })


    // ----------------  Otro script para cambiar color con teclas  -------------------

    function cambiarColor2(elemento, color) {
        elemento.style.backgroundColor = color;
    }

    const elemento2 = document.getElementById("key2");


    document.addEventListener("keydown", function(event) {

        if (event.key === "q" || event.key === "Q") {

            cambiarColor(elemento2, 'purple');
        }

        if (event.key === "w" || event.key === "W") {
            cambiarColor(elemento2, 'grey');
        }

        if (event.key === "e" || event.key ===  "E") {
            cambiarColor(elemento2, 'brown')
        }
         
    })





//function pintar_negro(elementId) {
 //   ele = document.querySelector('#' + elementId);
/*    ele.style.backgroundColor = "black"

}

const ele = document.getElementById("div1")

ele.addEventListener("click", function() {
    pintar(ele, 'black');

})  */