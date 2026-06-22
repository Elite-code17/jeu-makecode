controller.B.onEvent(ControllerButtonEvent.Released, function () {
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
    viemort = 3
    tiles.placeOnRandomTile(sprite, sprites.dungeon.doorClosedSouth)
    mort2 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . f f f f f . . . . . . 
        . . . . f f 5 5 5 f f . . . . . 
        . . . f f 5 5 5 5 5 f f . . . . 
        . . f f 5 5 5 5 5 5 5 f f . . . 
        . . f 5 5 5 5 5 f 2 5 5 f . . . 
        . d d d d d 5 5 2 2 5 5 f . . . 
        . d d d d d d 5 5 5 5 5 f . . . 
        . d d d d d d 5 5 5 5 f f . . . 
        . . . f f 5 5 5 5 5 f f . . 2 . 
        . . . . f f 5 5 5 f f . . . 2 2 
        . . . . . f f f f f . . . 2 2 2 
        . . . . . f 5 5 5 f . f f f f 2 
        . . . . . f 5 5 5 f f f 5 5 f . 
        . . . . . f f 5 5 5 5 5 5 5 f . 
        . . . . . . f f f f f f f f f . 
        `, SpriteKind.Enemy)
    mort2.follow(mario)
    tiles.placeOnTile(mort2, tiles.getTileLocation(12, 4))
    mort3 = sprites.create(img`
        . . f f f . . . . . . . . f f f 
        . f f c c . . . . . . f c b b c 
        f f c c . . . . . . f c b b c . 
        f c f c . . . . . . f b c c c . 
        f f f c c . c c . f c b b c c . 
        f f c 3 c c 3 c c f b c b b c . 
        f f b 3 b c 3 b c f b c c b c . 
        . c 1 b b b 1 b c b b c c c . . 
        . c 1 b b b 1 b b c c c c . . . 
        c b b b b b b b b b c c . . . . 
        c b 1 f f 1 c b b b b f . . . . 
        f f 1 f f 1 f b b b b f c . . . 
        f f 2 2 2 2 f b b b b f c c . . 
        . f 2 2 2 2 b b b b c f . . . . 
        . . f b b b b b b c f . . . . . 
        . . . f f f f f f f . . . . . . 
        `, SpriteKind.Enemy)
    mort3.follow(mario)
    tiles.placeOnTile(mort3, tiles.getTileLocation(5, 2))
    mort4 = sprites.create(img`
        ........................
        ............cc..........
        ............ccc.........
        ........cc..ccccccc.....
        ........ccccc555555cc...
        ........ccb5555555555c..
        .....cc..b555555555555c.
        .....cccb555555ff155555c
        ......cb55555555ff55d55c
        ......b5555555555555555c
        ...cc.b555dd5555bb13bbc.
        ...cccd55ddddd555b3335c.
        ....ccdd5ddddddd55b335c.
        .....bddddb55bdddd5555c.
        ..cccdddddb55bbbbbcccc..
        .ccccddddddb5555cbcccc..
        .cdccdddddddc555cbc55c..
        .cdddddddddddcccbbc5c...
        .cbddddddd55dbbbbccc....
        .ccbdddddd555dbbbcbc....
        ..cccddbbbd555bbccc.....
        ....ccbbbbbd555cc.......
        ......ccccbddddbc.......
        ..........cd5555dc......
        `, SpriteKind.Enemy)
    tiles.placeOnTile(mort4, tiles.getTileLocation(12, 13))
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`doorClosedNorth`, function (sprite, location) {
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`chestOpen`)
    info.changeCountdownBy(5)
    info.changeScoreBy(10)
})
info.onScore(80, function () {
    tiles.setTileAt(tiles.getTileLocation(13, 8), assets.tile`doorClosedNorth`)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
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
        sprites.destroy(mort)
    }
    if (viemort == 2) {
        viemort += -1
    }
    if (viemort == 3) {
        viemort += -1
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (action == 1) {
        info.changeScoreBy(1)
        sprites.destroy(mort, effects.spray, 500)
    }
    if (action == 0) {
        info.changeLifeBy(-1)
        sprites.destroy(mort, effects.spray, 500)
    }
})
let projectile: Sprite = null
let mort4: Sprite = null
let mort3: Sprite = null
let mort2: Sprite = null
let action = 0
let viemort = 0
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
    . . . . . f f f f f . . . . . . 
    . . . . f 1 1 1 1 1 f . . . . . 
    . . . f 1 1 1 1 1 1 1 f . . . . 
    . . . f 1 1 2 1 2 1 1 f . . f . 
    . f . f 1 1 2 1 2 1 1 f . f 2 f 
    f 2 f f 1 1 1 1 1 1 1 f f 2 f . 
    . f 2 f 1 1 1 1 1 1 f 2 2 f . . 
    . . f 2 f 1 1 1 1 f 2 2 f . . . 
    . . . f 2 f 1 1 1 f 2 f . . . . 
    . . . f f f f f f f f f . . . . 
    . . . f 2 2 f . f 2 2 f . . . . 
    . . f 2 2 f . . . f 2 2 f . . . 
    . f 2 2 f . . . . . f 2 2 f . . 
    `, SpriteKind.Enemy)
viemort = 3
mort.follow(mario)
controller.moveSprite(mario)
tiles.setTilemap(tilemap`niveau1`)
scene.cameraFollowSprite(mario)
tiles.placeOnRandomTile(mario, sprites.dungeon.doorClosedSouth)
tiles.placeOnRandomTile(mort, sprites.dungeon.collectibleInsignia)
info.startCountdown(60)
game.onUpdateInterval(2000, function () {
    mort.setVelocity(randint(-30, 30), randint(-30, 30))
})
forever(function () {
    pause(200)
    if (controller.A.isPressed()) {
        mario.setVelocity(0, 0)
        if (controller.left.isPressed()) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . 4 . . . . . 
                . . . . 2 . . . . 4 4 . . . . . 
                . . . . 2 4 . . 4 5 4 . . . . . 
                . . . . . 2 4 d 5 5 4 . . . . . 
                . . . . . 2 5 5 5 5 4 . . . . . 
                . . . . . . 2 5 5 5 5 4 . . . . 
                . . . . . . 2 5 4 2 4 4 . . . . 
                . . . . . . 4 4 . . 2 4 4 . . . 
                . . . . . 4 4 . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mario, -150, 0)
        }
        if (controller.up.isPressed()) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . 4 . . . . . 
                . . . . 2 . . . . 4 4 . . . . . 
                . . . . 2 4 . . 4 5 4 . . . . . 
                . . . . . 2 4 d 5 5 4 . . . . . 
                . . . . . 2 5 5 5 5 4 . . . . . 
                . . . . . . 2 5 5 5 5 4 . . . . 
                . . . . . . 2 5 4 2 4 4 . . . . 
                . . . . . . 4 4 . . 2 4 4 . . . 
                . . . . . 4 4 . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mario, 0, -150)
        }
        if (controller.right.isPressed()) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . 4 . . . . . 
                . . . . 2 . . . . 4 4 . . . . . 
                . . . . 2 4 . . 4 5 4 . . . . . 
                . . . . . 2 4 d 5 5 4 . . . . . 
                . . . . . 2 5 5 5 5 4 . . . . . 
                . . . . . . 2 5 5 5 5 4 . . . . 
                . . . . . . 2 5 4 2 4 4 . . . . 
                . . . . . . 4 4 . . 2 4 4 . . . 
                . . . . . 4 4 . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mario, 150, 0)
        }
        if (controller.down.isPressed()) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . 4 . . . . . 
                . . . . 2 . . . . 4 4 . . . . . 
                . . . . 2 4 . . 4 5 4 . . . . . 
                . . . . . 2 4 d 5 5 4 . . . . . 
                . . . . . 2 5 5 5 5 4 . . . . . 
                . . . . . . 2 5 5 5 5 4 . . . . 
                . . . . . . 2 5 4 2 4 4 . . . . 
                . . . . . . 4 4 . . 2 4 4 . . . 
                . . . . . 4 4 . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mario, 0, 150)
        }
    }
})
