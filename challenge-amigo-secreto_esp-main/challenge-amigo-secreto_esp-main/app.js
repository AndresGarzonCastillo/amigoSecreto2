// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {
  try {
    const amigoInput = document.getElementById("amigo");
    const amigo = amigoInput.value;
    if (!amigo) {
      alert("Ingrese un nombre para almacenar");
    } else {
      amigos.push(amigo);
      //console.log(amigos);
      alert("Se agrego al amigo " + amigo);
      amigoInput.value = "";
      let amigoElegido = document.getElementById("resultado");
      amigoElegido.innerHTML = "";
      mostrarAmigos();
    }
  } catch (error) {
    console.error("No se pudo agregar el amigo al arreglo");
  }
}

function mostrarAmigos() {
  let listaAmigos = document.getElementById("listaAmigos");
  listaAmigos.innerHTML = "";
  amigos.forEach((amigo) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    listaAmigos.appendChild(li);
  });
}

function sortearAmigo() {
  const elegirAmigo = Math.floor(Math.random() * amigos.length);
  const nombreAmigo = amigos[elegirAmigo];
  let amigoElegido = document.getElementById("resultado");
  try {
    //console.log(amigos);
    if ((amigos.length < 1)) {
      amigoElegido.innerHTML = "No hay nada de amigos para elegir";
    } else {
      amigoElegido.innerHTML = nombreAmigo;
    }
  } catch (error) {
    console.error("No se pudo consultar la lista de amigos");
  }
}
