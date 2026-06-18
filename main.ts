controller.A.onEvent(ControllerButtonEvent.Released, function () {
    mario.setImage(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 6 6 6 6 6 6 6 . . . 
        . . . . . 6 6 7 7 7 7 7 6 6 . . 
        . . . . . 6 7 7 7 7 7 7 7 6 . . 
        . . . . . 6 7 2 f 7 f 2 7 6 . . 
        . . . . . 6 7 7 7 7 7 7 7 6 . . 
        . . . . . . 7 7 7 7 7 7 7 . . . 
        f . . . . . 7 1 1 1 1 1 7 . . . 
        f f . . . . 7 7 7 7 7 7 7 . . . 
        . f f . . . 8 8 8 8 8 8 . . . . 
        . . f 4 8 8 8 8 8 4 4 f 4 4 . . 
        . . . 4 8 8 8 8 8 4 4 f 4 4 . . 
        . . . . . . . 8 8 4 4 f 4 4 . . 
        . . . . . . . 8 8 8 4 4 4 . . . 
        . . . . . . 8 8 8 . 8 4 . . . . 
        . . . . . . 8 8 . . 8 8 . . . . 
        `)
    action = 0
})
scene.onOverlapTile(SpriteKind.Player, sprites.jewels.jewel6, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`transparency16`)
    info.changeCountdownBy(5)
    info.changeScoreBy(10)
    info.setLife(3)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava0, function (sprite, location) {
    tiles.placeOnRandomTile(sprite, sprites.dungeon.doorClosedSouth)
    info.changeLifeBy(-1)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`doorClosedEast`, function (sprite, location) {
    game.showLongText("Bravo vous passez au Level 2", DialogLayout.Center)
    tiles.setCurrentTilemap(tilemap`niveau3`)
    tiles.placeOnRandomTile(sprite, sprites.dungeon.doorClosedSouth)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`doorClosedNorth`, function (sprite, location) {
    game.gameOver(true)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    mario.setImage(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . 9 9 . . . . . . . . . . . 
        . . . 9 9 9 . . . . . . . . . . 
        . . . . 9 9 9 . . . . . . . . . 
        . . . . . 9 9 9 . . . . . . . . 
        . . . . . . 9 9 9 . . . . . . . 
        . . . . . . . 9 9 9 . . f . . . 
        . . . . . . . . 9 9 9 f . . . . 
        . . . . . . . . . 9 f e . . . . 
        . . . . . . . . . f e e e . . . 
        . . . . . . . . f . . e e e . . 
        `)
    action = 1
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`chestOpen`)
    info.changeCountdownBy(5)
    info.changeScoreBy(10)
})
info.onScore(50, function () {
    tiles.setTileAt(tiles.getTileLocation(7, 15), assets.tile`doorClosedEast`)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleRedCrystal, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`transparency16`)
    info.changeCountdownBy(10)
    info.changeScoreBy(20)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (viemort == 1) {
        sprites.destroy(mort, effects.spray, 500)
    }
    if (viemort == 2) {
        viemort += -1
    }
    if (viemort == 3) {
        viemort += -2
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (action == 1) {
        sprites.destroy(mort, effects.spray, 500)
        info.changeScoreBy(1)
    }
    if (action == 0) {
        sprites.destroy(mort, effects.spray, 500)
        info.changeLifeBy(-1)
    }
})
let projectile: Sprite = null
let viemort = 0
let action = 0
let mort: Sprite = null
let mario: Sprite = null
mario = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . 6 6 6 6 6 6 6 . . . 
    . . . . . 6 6 7 7 7 7 7 6 6 . . 
    . . . . . 6 7 7 7 7 7 7 7 6 . . 
    . . . . . 6 7 2 f 7 f 2 7 6 . . 
    . . . . . 6 7 7 7 7 7 7 7 6 . . 
    . . . . . . 7 7 7 7 7 7 7 . . . 
    f . . . . . 7 1 1 1 1 1 7 . . . 
    f f . . . . 7 7 7 7 7 7 7 . . . 
    . f f . . . 8 8 8 8 8 8 . . . . 
    . . f 4 8 8 8 8 8 4 4 f 4 4 . . 
    . . . 4 8 8 8 8 8 4 4 f 4 4 . . 
    . . . . . . . 8 8 4 4 f 4 4 . . 
    . . . . . . . 8 8 8 4 4 4 . . . 
    . . . . . . 8 8 8 . 8 4 . . . . 
    . . . . . . 8 8 . . 8 8 . . . . 
    `, SpriteKind.Player)
info.setLife(3)
mort = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . 9 9 9 9 9 . . . . . . 
    . . . . 9 1 1 1 1 1 9 . . . . . 
    . . . 9 1 1 1 1 1 1 1 9 . . . . 
    . . . 9 1 1 2 1 2 1 1 9 . . 9 . 
    . 9 . 9 1 1 2 1 2 1 1 9 . 9 2 9 
    9 2 9 9 1 1 1 1 1 1 1 9 9 2 9 . 
    . 9 2 9 1 1 1 1 1 1 9 2 2 9 . . 
    . . 9 2 9 1 1 1 1 9 2 2 9 . . . 
    . . . 9 2 9 1 1 1 9 2 9 . . . . 
    . . . 9 9 9 9 9 9 9 9 9 . . . . 
    . . . 9 2 2 9 . 9 2 2 9 . . . . 
    . . 9 2 2 9 . . . 9 2 2 9 . . . 
    . 9 2 2 9 . . . . . 9 2 2 9 . . 
    `, SpriteKind.Enemy)
mort.follow(mario)
controller.moveSprite(mario)
tiles.setTilemap(tilemap`niveau1`)
scene.cameraFollowSprite(mario)
tiles.placeOnRandomTile(mario, sprites.dungeon.doorClosedSouth)
info.startCountdown(60)
tiles.placeOnTile(mort, tiles.getTileLocation(3, 9))
game.onUpdateInterval(2000, function () {
    mort.setVelocity(randint(-30, 30), randint(-30, 30))
})
forever(function () {
    pause(300)
    if (controller.right.isPressed() && controller.A.isPressed()) {
        projectile = sprites.createProjectileFromSprite(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . 2 . . . . . . . . . . . 
            . . . 2 2 2 2 2 2 2 2 2 2 2 . . 
            . . . . 2 . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, mario, 150, 0)
    }
    if (controller.left.isPressed() && controller.A.isPressed()) {
        projectile = sprites.createProjectileFromSprite(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . 2 . . . . 
            . . . 2 2 2 2 2 2 2 2 2 2 . . . 
            . . . . . . . . . . . 2 . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, mario, -150, 0)
    }
    if (controller.up.isPressed() && controller.A.isPressed()) {
        projectile = sprites.createProjectileFromSprite(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . 2 2 2 . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, mario, 0, -150)
    }
    if (controller.down.isPressed() && controller.A.isPressed()) {
        projectile = sprites.createProjectileFromSprite(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . 2 2 2 . . . . . . 
            . . . . . . . . 2 . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, mario, 0, 150)
    }
})
