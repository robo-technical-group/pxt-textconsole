/* First test: Random characters on the screen */
/*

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
*/

/* Second test: Echo typed text to the screen with cursor */

/*

TextConsole.init(image.font8, NumberFormat.UInt16LE)
info.setLife(TextConsole.getCols())
info.setScore(TextConsole.getRows())
TextConsole.setCursorStyle(CursorStyle.Block)
TextConsole.moveCursor(0, 8)
KeyboardInput.enableKeyboard()

game.onPaint(() => {
    TextConsole.draw(screen)
})

KeyboardInput.onKeyPressed((key: browserEvents.Key) => {
    switch (key) {
        case browserEvents.Key.Backspace:
            TextConsole.backspaceCharacterAtCursor()
            break
        
        case browserEvents.Key.Delete:
            TextConsole.deleteCharacterAtCursor()
            break
        
        case browserEvents.Key.Enter:
            TextConsole.moveCursorToNextLine()
            break
    }
})

KeyboardInput.onCharTyped((chars: string) => {
    TextConsole.setCharsAtCursor(chars, 1)
})

controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    TextConsole.setCharsAtCursor("Welcome to the TextConsole demo!", 1, true)
})

controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    TextConsole.clear()
})

*/

/* Third test: Verify simplified enable / disable functionality. */
TextConsole.enable(null, NumberFormat.UInt16LE, CursorStyle.Block)
