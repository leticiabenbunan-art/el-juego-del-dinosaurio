let piedrita: game.LedSprite = null
input.onButtonPressed(Button.A, function () {
    let pies_dinosaurio: game.LedSprite = null
    let cabeza_de_dinosaurio: game.LedSprite = null
    cabeza_de_dinosaurio.change(LedSpriteProperty.Y, -1)
    pies_dinosaurio.change(LedSpriteProperty.Y, -1)
    basic.pause(1000)
    cabeza_de_dinosaurio.change(LedSpriteProperty.Y, 1)
    pies_dinosaurio.change(LedSpriteProperty.Y, 1)
})
function piedrita2 () {
    piedrita = game.createSprite(4, 4)
}
basic.forever(function () {
    piedrita = game.createSprite(4, 4)
    for (let index = 0; index < 4; index++) {
        piedrita.change(LedSpriteProperty.X, 1)
    }
})
basic.forever(function () {
	
})
