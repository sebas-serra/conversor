@namespace
class SpriteKind:
    arbol = SpriteKind.create()
arbol2: Sprite = None
scene.set_background_color(7)
jugador = sprites.create(assets.image("""
    myImage4
    """), SpriteKind.player)
jugador.set_position(80, 80)
controller.move_sprite(jugador)
jugador.set_stay_in_screen(True)
for index in range(4):
    arbol2 = sprites.create(assets.image("""
        myImage
        """), SpriteKind.arbol)
    arbol2.set_position(randint(15, 145), randint(15, 145))