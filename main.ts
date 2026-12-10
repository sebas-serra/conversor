let i: number;
let cantidad: number;
//  Tabla de conversión (kg de leña por unidad)
let productos = ["Gallina", "Patatas (kg)", "Cabra", "Huevos", "Caballo"]
let lena = [6, 2 / 1.5, 5, 3 / 12, 12]
let solo_enteros = [true, false, true, true, true]
//  Muestra el menú y devuelve la opción elegida
function mostrar_menu(): number {
    let texto = "MENU\n"
    for (let i = 0; i < productos.length; i++) {
        texto = texto + ("" + (i + 1)) + ". " + productos[i] + "\n"
    }
    texto = texto + "6. Salir"
    game.showLongText(texto, DialogLayout.Full)
    return game.askForNumber("Opcion (1-6)", 1)
}

//  Comprueba que la cantidad sea positiva y entera si hace falta
function cantidad_valida(i: number, cantidad: number): boolean {
    if (cantidad <= 0) {
        return false
    }
    
    if (solo_enteros[i] && cantidad % 1 != 0) {
        return false
    }
    
    return true
}

//  Calcula los kg de leña con 2 decimales
function calcular_lena(i: number, cantidad: number): number {
    return Math.round(cantidad * lena[i] * 100) / 100
}

//  ===== PROGRAMA PRINCIPAL =====
scene.setBackgroundColor(7)
let opcion = 0
while (opcion != 6) {
    opcion = mostrar_menu()
    if (opcion >= 1 && opcion <= 5) {
        i = opcion - 1
        cantidad = game.askForNumber("Cuantos " + productos[i] + "?", 5)
        if (cantidad_valida(i, cantidad)) {
            game.splash("Necesitas " + ("" + calcular_lena(i, cantidad)) + " kg", "de lena de pino")
        } else {
            game.splash("Cantidad no valida!")
        }
        
    } else if (opcion != 6) {
        game.splash("Opcion no valida!")
    }
    
}
game.splash("Hasta pronto!")
game.over(true)
