const boton = document.getElementById("boton");

boton.addEventListener('click',() =>{
    fetch("perfil.json")

// 2.cuando el archivo llega,lo convertimos a un objeto con response.json()

.then(response =>response.json())

// 3. cuando los datos estan listos, ejecutamos el siguiente bloque

.then(data =>{
    console.log("Llegaron los datos con exito");
    // 4.Mostramos la informacion de JSON en consola
    console.log("nombre:", data.nombre);
    console.log("edad:", data.edad);
    console.log("profesion:", data.profesion);

    // 5.podemos incluso usarlo para mostrar un mensaje personalisado

    console.log(`Hola  ${data.nombre} !Bienvenida al sistema!`);
})
// 6.Si algo sale mal (por ejemplo,no existe el archivo),mostramos el error
.catch(error =>{
    console.error('Error al cargar el JSON:', error);
});
});





