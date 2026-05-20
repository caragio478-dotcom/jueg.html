const preguntas = [

{
    pregunta:"¿?",
    opciones:["Celulares","Comida y amor","Videojuegos"],
    correcta:1
},

{
    pregunta:"¿Qué debemos darle a un perro rescatado?",
    opciones:["Maltrato","Ayuda","Basura"],
    correcta:1
},

{
    pregunta:"¿Qué hacen las donaciones?",
    opciones:["Ayudan perros","Nada","Rompen comida"],
    correcta:0
}

];

let actual = 0;

let puntos = 0;

function cargarPregunta(){

    document.getElementById("pregunta").innerHTML =
    preguntas[actual].pregunta;

    document.getElementById("op1").innerHTML =
    preguntas[actual].opciones[0];

    document.getElementById("op2").innerHTML =
    preguntas[actual].opciones[1];

    document.getElementById("op3").innerHTML =
    preguntas[actual].opciones[2];

}

function respuesta(opcion){

    let botones = [

        document.getElementById("op1"),
        document.getElementById("op2"),
        document.getElementById("op3")

    ];

    // DESACTIVAR BOTONES

    botones.forEach(boton => {

        boton.disabled = true;

    });

    // RESPUESTA CORRECTA

    let correcta = preguntas[actual].correcta;

    // SI ELIGIO BIEN

    if(opcion == correcta){

        puntos++;

        botones[opcion].style.background = "green";
        botones[opcion].style.color = "white";

    }else{

        // RESPUESTA INCORRECTA

        botones[opcion].style.background = "red";
        botones[opcion].style.color = "white";

        // MOSTRAR CORRECTA EN VERDE

        botones[correcta].style.background = "green";
        botones[correcta].style.color = "white";

    }

    document.getElementById("puntaje").innerHTML =
    "Puntaje: " + puntos;

    // ESPERAR 2 SEGUNDOS

    setTimeout(() => {

        actual++;

        if(actual < preguntas.length){

            // RESETEAR BOTONES

            botones.forEach(boton => {

                boton.style.background = "white";
                boton.style.color = "#ff7b00";

                boton.disabled = false;

            });

            cargarPregunta();

        }else{

            finalizarJuego();

        }

    },2000);

}

function finalizarJuego(){

    document.querySelector(".quiz").style.display =
    "none";

    document.querySelector(".donacion").style.display =
    "block";

    let porcentaje = 1;

    setTimeout(() => {

        document.getElementById("progreso").style.width =
        porcentaje + "%";

        document.getElementById("texto").innerHTML =
        porcentaje + "% completado";

    },500);

}

cargarPregunta();