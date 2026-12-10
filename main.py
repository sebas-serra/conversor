# Tabla de conversión (kg de leña por unidad)
productos = ["Gallina", "Patatas (kg)", "Cabra", "Huevos", "Caballo"]
lena = [6, 2 / 1.5, 5, 3 / 12, 12]
solo_enteros = [True, False, True, True, True]


# Muestra el menú y devuelve la opción elegida
def mostrar_menu():
    texto = "MENU\n"
    for i in range(len(productos)):
        texto = texto + str(i + 1) + ". " + productos[i] + "\n"
    texto = texto + "6. Salir"
    game.show_long_text(texto, DialogLayout.FULL)
    return game.ask_for_number("Opcion (1-6)", 1)


# Comprueba que la cantidad sea positiva y entera si hace falta
def cantidad_valida(i: number, cantidad: number):
    if cantidad <= 0:
        return False
    if solo_enteros[i] and cantidad % 1 != 0:
        return False
    return True


# Calcula los kg de leña con 2 decimales
def calcular_lena(i: number, cantidad: number):
    return Math.round(cantidad * lena[i] * 100) / 100


# ===== PROGRAMA PRINCIPAL =====
scene.set_background_color(7)
opcion = 0
while opcion != 6:
    opcion = mostrar_menu()
    if opcion >= 1 and opcion <= 5:
        i = opcion - 1
        cantidad = game.ask_for_number("Cuantos " + productos[i] + "?", 5)
        if cantidad_valida(i, cantidad):
            game.splash("Necesitas " + str(calcular_lena(i, cantidad)) + " kg", "de lena de pino")
        else:
            game.splash("Cantidad no valida!")
    elif opcion != 6:
        game.splash("Opcion no valida!")

game.splash("Hasta pronto!")
game.over(True)
