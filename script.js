document.addEventListener("DOMContentLoaded", function() {
    
    const imagenes = [
        "img/sonrisa.jpg", 
        "img/practica.webp", 
        "img/consulta.webp",
        "img/chequeo.jpg",
        "img/paciente.jpg"
    ];
    
    let indiceActual = 0;

    const imagenPrincipal = document.getElementById("imagenPrincipal");
    const btnanterior = document.getElementById("btnanterior"); 
    const btnsiguiente = document.getElementById("btnsiguiente"); 

    function mostrarImagen(indice) {
        if (imagenPrincipal) {
            imagenPrincipal.src = imagenes[indice];
        }
    }

    if (btnsiguiente) {
        btnsiguiente.addEventListener("click", function() {
            indiceActual++;
            if (indiceActual >= imagenes.length) {
                indiceActual = 0; 
            }
            mostrarImagen(indiceActual);
        });
    }

    if (btnanterior) {
        btnanterior.addEventListener("click", function() {
            indiceActual--;
            if (indiceActual < 0) {
                indiceActual = imagenes.length - 1; 
            }
            mostrarImagen(indiceActual);
        });
    }

    mostrarImagen(indiceActual);


    const form = document.getElementById('my-form');
    
    if (form) {
        form.addEventListener("submit", function(e) {
            const data = new FormData(form);
            const action = e.target.action;
            
            fetch(action, {
                method: 'POST',
                body: data,
            })
            .then(() => {
                alert("Formulario enviado");
            });
        });
    }
});