import filesystem from 'fs';

async function crearArchivoA (archivoA, contenidoA) {
    await filesystem.promises.writeFile(archivoA + '.txt', contenidoA, {encoding: 'utf-8'} );
    console.log(`Archivo ${archivoA} creado exitosamente.`);
}

async function crearArchivoB (archivoB, contenidoB) {
    await filesystem.promises.writeFile(archivoB + '.txt', contenidoB, {encoding: 'utf-8'} );
    console.log(`Archivo ${archivoB} creado exitosamente.`);
}
async function resultado (archivoA, archivoB) {
    const contenidoA = await filesystem.promises.readFile(archivoA + '.txt', {encoding: 'utf-8'});
    const contenidoB = await filesystem.promises.readFile(archivoB + '.txt', {encoding: 'utf-8'});
    console.log(`Contenido de ${archivoA}: ${contenidoA}`);
    console.log(`Contenido de ${archivoB}: ${contenidoB}`);
    const suma = parseInt(contenidoA) + parseInt(contenidoB);
    await filesystem.promises.writeFile('resultado.txt', `Contenido de ${archivoA}: ${contenidoA}\nContenido de ${archivoB}: ${contenidoB}\nSuma: ${suma}`, {encoding: 'utf-8'});
    console.log('Archivo resultado.txt creado exitosamente.');
}
export { crearArchivoA, crearArchivoB, resultado };


async function main() {
    await crearArchivoA('archivoA', '200');
    await crearArchivoB('archivoB', '800');
    await resultado('archivoA', 'archivoB');  
}


main();

