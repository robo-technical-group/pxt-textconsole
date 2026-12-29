const CHARS: string = "`1234567890-=qwertyuiop[]\\asdfghjkl;'zxcvbnm,./~!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:\"ZXCVBNM<>?"
TextConsole.init(image.font8, NumberFormat.UInt16LE)
TextConsole.setChars("The quick brown fox", 0, 0)
TextConsole.setChars("jumped over the lazy dog.", 0, 1)

game.onPaint(() => {
    TextConsole.draw(screen)
})

game.onUpdateInterval(1000, () => {
    let col: number = randint(0, TextConsole.getCols())
    let row: number = randint(0, TextConsole.getRows())
    let char: string = CHARS.charAt(randint(0, CHARS.length - 1))
    let color: number = randint(2, 14)
    TextConsole.setChars(char, col, row, color)
})
