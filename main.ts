basic.forever(function () {
    music.play(music.stringPlayable("E B C5 A B G A F ", 120), music.PlaybackMode.LoopingInBackground)
    basic.showNumber(0)
    basic.showLeds(`
        # . . . #
        . # . # .
        . . # . #
        . # . # .
        # . # . .
        `)
    basic.showIcon(IconNames.Scissors)
    basic.showString("Katseye!")
    basic.clearScreen()
})
