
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


    // ----------------  Otro script para cambiar color con teclas agregando un div aplicando una funcion  -------------------

    function agregarElemento(){
        const nuevoDiv = document.createElement("div");
        nuevoDiv.id = "cuadro-dinamico";
        nuevoDiv.style.width = "200px";
        nuevoDiv.style.height = "200px";
        nuevoDiv.style.border = "5px solid black";
        nuevoDiv.style.backgroundColor = "white";
        
        // Seleccionamos el container para meter el div ahí
        const contenedor = document.querySelector(".container")
        contenedor.appendChild(nuevoDiv);
        return nuevoDiv;

    }

    const elemento2 = agregarElemento();


    function cambiarColor2(ele, color) {
        ele.style.backgroundColor = color;
    }

document.addEventListener("keydown", function(event) {
    // Usamos 'toLowerCase()' para simplificar y no repetir if/A/a
    const tecla = event.key.toLowerCase();
    
    if (tecla === "q") cambiarColor2(elemento2, 'purple');
    if (tecla === "w") cambiarColor2(elemento2, 'grey');
    if (tecla === "e") cambiarColor2(elemento2, 'brown');
});


    document.addEventListener("keydown", function(event) {
        // Usamos 'toLowerCase()' para simplificar y no repetir if/A/a
        const tecla = event.key.toLowerCase();

        if (tecla === "q") cambiarColor2(elemento2, 'purple');

        if (tecla === "w") cambiarColor2(elemento2, 'grey');

        if (tecla === "e")  cambiarColor2(elemento2, 'brown')
        
         
    })

    


//function pintar_negro(elementId) {
 //   ele = document.querySelector('#' + elementId);
/*    ele.style.backgroundColor = "black"

}

const ele = document.getElementById("div1")

ele.addEventListener("click", function() {
    pintar(ele, 'black');

})  */