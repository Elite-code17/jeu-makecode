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
    tiles.setTileAt(location, assets.tile`transparency16`)
    info.changeCountdownBy(5)
    info.changeScoreBy(10)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function (sprite, otherSprite) {
    if (action == 1) {
        sprites.destroy(mort, effects.spray, 500)
        info.changeScoreBy(1)
    }
    if (action == 0) {
        sprites.destroy(mort, effects.spray, 500)
        info.changeLifeBy(-1)
    }
})
info.onScore(50, function () {
    tiles.setTileAt(tiles.getTileLocation(7, 15), assets.tile`transparency16`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`transparency16`, function (sprite, location) {
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleRedCrystal, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`transparency16`)
    info.changeCountdownBy(10)
    info.changeScoreBy(20)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(mort, effects.spray, 300)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(mort, effects.spray, 50)
    mort = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . f f f f f . . . . . . 
        . . . . f f . . . f f . . . . . 
        . . . f f . . . . . f f . . . . 
        . . . f . . f . f . . f . . f . 
        . f . f . . 2 . 2 . . f . f 2 f 
        f 2 f f . . . . . . . f f 2 f . 
        . f 2 2 f . . . . . f 2 2 f . . 
        . . f 2 2 f . f . f 2 2 f . . . 
        . . . f 2 f . f . f 2 f . . . . 
        . . . . f f f f f f f . . . . . 
        . . . f 2 2 f . f 2 2 f . . . . 
        . . f 2 2 f . . . f 2 2 f . . . 
        . f 2 2 f . . . . . f 2 2 f . . 
        `, SpriteKind.Enemy)
    tiles.placeOnRandomTile(mort, sprites.dungeon.collectibleInsignia)
})
let projectile: Sprite = null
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
mort = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . f f f f f . . . . . . 
    . . . . f f . . . f f . . . . . 
    . . . f f . . . . . f f . . . . 
    . . . f . . f . f . . f . . f . 
    . f . f . . 2 . 2 . . f . f 2 f 
    f 2 f f . . . . . . . f f 2 f . 
    . f 2 2 f . . . . . f 2 2 f . . 
    . . f 2 2 f . f . f 2 2 f . . . 
    . . . f 2 f . f . f 2 f . . . . 
    . . . . f f f f f f f . . . . . 
    . . . f 2 2 f . f 2 2 f . . . . 
    . . f 2 2 f . . . f 2 2 f . . . 
    . f 2 2 f . . . . . f 2 2 f . . 
    `, SpriteKind.Enemy)
tiles.placeOnRandomTile(mort, sprites.dungeon.collectibleInsignia)
mort.follow(mario)
controller.moveSprite(mario)
tiles.setTilemap(tilemap`niveau1`)
scene.cameraFollowSprite(mario)
tiles.placeOnRandomTile(mario, sprites.dungeon.doorClosedSouth)
info.startCountdown(60)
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
