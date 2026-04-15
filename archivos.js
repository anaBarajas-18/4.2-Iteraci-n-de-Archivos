
const fs = require('fs');
const readline = require('readline');


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function pregunta(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function main() {
    console.log('=== SISTEMA DE GESTIÓN DE NOMBRES ===\n');
    
    // Creación del archivo y captura de nombres
    console.log('Ingreso de nombres');
    console.log('Debe ingresar al menos 5 nombres diferentes.\n');
    
    let nombres = [];
    
    while (nombres.length < 5) {
        const nombre = await pregunta(`Ingrese nombre #${nombres.length + 1}: `);
        
        // Validación: nombre no vacío
        if (!nombre.trim()) {
            console.log(' Error: El nombre no puede estar vacío. Intente nuevamente.');
            continue;
        }
        
        // Validación: nombre no duplicado 
        const nombreExiste = nombres.some(n => n.toLowerCase() === nombre.trim().toLowerCase());
        
        if (nombreExiste) {
            console.log(' Error: Este nombre ya fue ingresado. Ingrese un nombre diferente.');
            continue;
        }
        
        nombres.push(nombre.trim());
        console.log(` Nombre "${nombre.trim()}" agregado (${nombres.length}/5)\n`);
    }
    
    // Guardar nombres en datos.txt
    const contenidoInicial = nombres.join('\n');
    fs.writeFileSync('datos.txt', contenidoInicial, 'utf8');
    console.log(' Archivo "datos.txt" creado exitosamente.\n');
    
    //  Lectura del archivo (método síncrono)
    console.log(' Lectura del archivo con readFileSync');
    try {
        const contenidoLeido = fs.readFileSync('datos.txt', 'utf8');
        console.log('Contenido de datos.txt:');
        console.log('------------------------');
        console.log(contenidoLeido);
        console.log('------------------------\n');
    } catch (error) {
        console.error(' Error al leer el archivo:', error.message);
        rl.close();
        return;
    }
    
    // Procesamiento de datos
    console.log(' Procesamiento de datos');
    
    // Validación: archivo no vacío
    const contenidoProcesar = fs.readFileSync('datos.txt', 'utf8');
    
    if (!contenidoProcesar.trim()) {
        console.log(' Error: El archivo está vacío.');
        rl.close();
        return;
    }
    
    // Separar por líneas
    const listaNombres = contenidoProcesar.split('\n').filter(nombre => nombre.trim() !== '');
    
    console.log(` Total de nombres: ${listaNombres.length}`);
    
    // Mostrar nombres en mayúsculas
    console.log('\n Nombres en MAYÚSCULAS:');
    const nombresMayusculas = listaNombres.map(nombre => nombre.toUpperCase());
    nombresMayusculas.forEach((nombre, index) => {
        console.log(`  ${index + 1}. ${nombre}`);
    });
    
    // Encontrar nombre con mayor longitud
    const nombreMasLargo = listaNombres.reduce((a, b) => a.length > b.length ? a : b);
    console.log(`\n Nombre con mayor longitud: "${nombreMasLargo}" (${nombreMasLargo.length} caracteres)`);
    
    // Ordenar alfabéticamente
    const nombresOrdenados = [...listaNombres].sort((a, b) => a.localeCompare(b));
    console.log('\n📋 Nombres ordenados alfabéticamente:');
    nombresOrdenados.forEach((nombre, index) => {
        console.log(`  ${index + 1}. ${nombre}`);
    });
    
    // Escritura de resultados
    console.log('\n Generando archivo de resultados');
    
    const resultados = [
        '=== REPORTE DE NOMBRES ===',
        `Fecha de generación: ${new Date().toLocaleString()}`,
        '',
        '--- LISTA ORIGINAL ---',
        ...listaNombres.map((nombre, i) => `${i + 1}. ${nombre}`),
        '',
        '--- LISTA EN MAYÚSCULAS ---',
        ...nombresMayusculas.map((nombre, i) => `${i + 1}. ${nombre}`),
        '',
        '--- LISTA ORDENADA ALFABÉTICAMENTE ---',
        ...nombresOrdenados.map((nombre, i) => `${i + 1}. ${nombre}`),
        '',
        '--- ESTADÍSTICAS ---',
        `Total de nombres: ${listaNombres.length}`,
        `Nombre con mayor longitud: ${nombreMasLargo} (${nombreMasLargo.length} caracteres)`,
        '',
        '=== FIN DEL REPORTE ==='
    ];
    
    const contenidoResultado = resultados.join('\n');
    fs.writeFileSync('resultado.txt', contenidoResultado, 'utf8');
    console.log(' Archivo "resultado.txt" creado exitosamente.');
    
    // Mostrar contenido del resultado
    console.log('\n Contenido de resultado.txt:');
    console.log('------------------------');
    console.log(contenidoResultado);
    console.log('------------------------\n');
    
    console.log(' Programa finalizado exitosamente.');
    rl.close();
}

//Validación inicial del archivo datos.txt
console.log('Verificando existencia de archivo previo...');
if (fs.existsSync('datos.txt')) {
    console.log('  Archivo "datos.txt" existente será sobrescrito.\n');
} else {
    console.log(' Se creará un nuevo archivo "datos.txt".\n');
}

// Ejecutar función principal
main().catch(error => {
    console.error(' Error inesperado:', error.message);
    rl.close();
});