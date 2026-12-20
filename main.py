@namespace
class SpriteKind:
    arbol = SpriteKind.create()
    mercado = SpriteKind.create()

def on_up_pressed():
    jugador.set_image(assets.image("""
        myImage2
        """))
controller.up.on_event(ControllerButtonEvent.PRESSED, on_up_pressed)

def abrir_menu():
    global menu_abierto, items, menu_mercado
    menu_abierto = True
    controller.move_sprite(jugador, 0, 0)
    pause(150)
    items = [miniMenu.create_menu_item("" + productos[0] + "-" + str(Math.round(coste[0]) * 100 / 100) + "kg")]
    index = 0
    while index <= len(productos) - 2:
        items.append(miniMenu.create_menu_item("" + productos[index + 1] + "-" + str(Math.round(coste[index + 1]) * 100 / 100) + "kg"))
        index += 1
    items.append(miniMenu.create_menu_item("Ver inventario"))
    items.append(miniMenu.create_menu_item("Cerrar"))
    menu_mercado = miniMenu.create_menu_from_array(items)
    miniMenu.set_title(menu_mercado, "Madera: " + str(madera) + " kg")
    
    def on_button_pressed_a(selection, selectedIndex):
        if index2 < 5:
            comprar(index2)
        elif index2 == 5:
            mostrar_inventario()
        else:
            cerrar_menu()
    miniMenu.on_button_pressed(menu_mercado, miniMenu.Button.A, on_button_pressed_a)
    
    
    def on_button_pressed_b(selection2, selectedIndex2):
        cerrar_menu()
    miniMenu.on_button_pressed(menu_mercado, miniMenu.Button.B, on_button_pressed_b)
    
def mostrar_inventario():
    global menu_mercado
    menu_mercado = miniMenu.create_menu_from_array(items)
    miniMenu.set_title(menu_mercado, "Madera: " + str(madera) + " kg")

def on_a_pressed():
    global talado, madera
    if not (menu_abierto):
        talado = False
    for value in sprites.all_of_kind(SpriteKind.arbol):
        if jugador.overlaps_with(value) and talado == False:
            sprites.destroy(value, effects.disintegrate, 300)
            info.set_score(madera)
            madera += madera_por_arbol
            jugador.say_text("" + str(madera_por_arbol) + "kg", 800, False)
            talado = True
    if talado == False:
        if jugador.overlaps_with(casa):
            abrir_menu()
        else:
            jugador.say_text("Busca un arbol", 800, False)
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

def on_left_pressed():
    jugador.set_image(assets.image("""
        myImage1
        """))
controller.left.on_event(ControllerButtonEvent.PRESSED, on_left_pressed)

def comprar(indice: number):
    pass

def on_right_pressed():
    jugador.set_image(assets.image("""
        myImage0
        """))
controller.right.on_event(ControllerButtonEvent.PRESSED, on_right_pressed)

def on_down_pressed():
    jugador.set_image(assets.image("""
        myImage4
        """))
controller.down.on_event(ControllerButtonEvent.PRESSED, on_down_pressed)

def cerrar_menu():
    global menu_mercado
    menu_mercado = miniMenu.create_menu_from_array(items)
    miniMenu.set_title(menu_mercado, "Madera: " + str(madera) + " kg")
talado = False
menu_mercado: Sprite = None
items: List[miniMenu.MenuItem] = []
arbol2: Sprite = None
jugador: Sprite = None
casa: Sprite = None
madera_por_arbol = 0
coste: List[number] = []
madera = 0
menu_abierto = False
productos: List[str] = []
index2 = 0
menu_abierto = False
madera = 0
productos = ["Gallina", "Patata(kg)", "Cabra", "Huevo", "Caballo"]
coste = [6, 1.3333, 5, 0.25, 12]
inventario = [0, 0, 0, 0, 0]
info.set_score(0)
madera_por_arbol = 0
scene.set_background_color(7)
casa = sprites.create(assets.image("""
    myImage3
    """), SpriteKind.mercado)
jugador = sprites.create(assets.image("""
    myImage4
    """), SpriteKind.player)
jugador.set_position(80, 80)
casa.set_position(80, 28)
controller.move_sprite(jugador)
jugador.set_stay_in_screen(True)
for index3 in range(4):
    arbol2 = sprites.create(assets.image("""
        myImage
        """), SpriteKind.arbol)
    arbol2.set_position(randint(65, 110), randint(65, 110))