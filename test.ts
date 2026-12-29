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
TextConsole.setScroll(true)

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


/* Third test: Verify simplified enable functionality. */
// TextConsole.enable(null, NumberFormat.UInt16LE, CursorStyle.Block, true)

/* Fourth test: Test enable / disable functionality */
/*
*/
let mySprite: Sprite = null

function createSprite(): void {
    mySprite = sprites.create(sprites.duck.duck3, SpriteKind.Player)
    mySprite.setPosition(80, 60)
    mySprite.setVelocity(50, 50)
    mySprite.setBounceOnWall(true)
}

function showTitle(): void {
    TextConsole.setCharsAtCursor(TEST_STRING, 1, true)
    TextConsole.moveCursorToNextLine()
}

controller.A.onEvent(ControllerButtonEvent.Pressed, () => {
    sprites.destroyAllSpritesOfKind(SpriteKind.Player)
    TextConsole.enable(null, NumberFormat.UInt16LE, CursorStyle.Block, true, false)
    if (!testDisplayed) {
        showTitle()
        testDisplayed = true
    }
})

controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    TextConsole.disable()
    createSprite()
})

createSprite()

/* Fifth test: Query color and character at specific location on the screen. */
/*
*/
KeyboardInput.onKeyPressed((key: browserEvents.Key) => {
    switch (key) {
        case browserEvents.Key.LeftControl:
            let row: number = game.askForNumber("Enter row (0-" + (TextConsole.getRows() - 1) + "):")
            let col: number = game.askForNumber("Enter column (0-" + (TextConsole.getCols() - 1) + "):")
            let char: string = TextConsole.getCharAtLocation(col, row)
            let color: number = TextConsole.getColorAtLocation(col, row)
            game.showLongText("Character at (" + row + ", " + col + ") is '" + char + "' with color " + color, DialogLayout.Bottom)
            break
        
        case browserEvents.Key.Alt:
            showTitle()
            break
    }
})

/* Sixth test: Verify support for newline and tabs. */
/*
*/
const TEST_STRING: string = "This is a test string with a newline\nand a tab\tcharacter."
let testDisplayed: boolean = false

/* Seventh test: Verify support for non-printable characters. */
TextConsole.setNonPrintableCharacters("`")
