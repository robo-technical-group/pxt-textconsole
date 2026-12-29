namespace TextConsole {
    const CURSOR_BLINK_INTERVAL: number = 500
    const TAB_WIDTH: number = 8

    let b: Buffer = null
    let cursorCol: number = 0
    let cursorRow: number = 0
    let cursorStyle: CursorStyle = CursorStyle.None
    let enabled: boolean = false
    let f: image.Font = null
    let fgColor: number = 1
    let format: NumberFormat = -1
    let formatLength: number = 0
    let height: number = 0
    let nextBlinkTime: number = CURSOR_BLINK_INTERVAL
    let noPrint: string = ""
    let scroll: boolean = false
    let showCursor: boolean = true
    let width: number = 0

    export function backspaceCharacterAtCursor(): void {
        if (cursorCol > 0) {
            cursorCol--
        } else {
            if (cursorRow > 0) {
                cursorRow--
                cursorCol = width - 1
            }
        }
        let offset: number = (cursorRow * width + cursorCol) * formatLength
        b.setNumber(format, offset, 0)
    }

    export function clear(): void {
        b = Buffer.create(width * height * formatLength)
        cursorCol = 0
        cursorRow = 0
    }

    export function deleteCharacterAtCursor(): void {
        let offset: number = (cursorRow * width + cursorCol) * formatLength
        b.setNumber(format, offset, 0)
    }

    export function disable(): void {
        KeyboardInput.disableKeyboard()
        enabled = false
    }

    export function draw(i: Image): void {
        if (game.runtime() >= nextBlinkTime) {
            nextBlinkTime = game.runtime() + CURSOR_BLINK_INTERVAL
            showCursor = !showCursor
        }

        if (b == null) {
            return
        }
        if (f == null) {
            init()
        }
        for (let row: number = 0; row < height; row++) {
            for (let col: number = 0; col < width; col++) {
                let offset: number = (row * width + col) * formatLength
                let d: number = b.getNumber(format, offset)
                let x: number = col * f.charWidth
                let y: number = row * f.charHeight
                if (d > 0) {
                    let color: number = d >>> (formatLength * 8 - 4)
                    let shifts: number = 32 - formatLength * 8 + 4
                    let charCode: number = (d << shifts) >>> shifts
                    i.print(String.fromCharCode(charCode), x, y, color, f)
                }
                if (showCursor &&
                    cursorStyle !== CursorStyle.None &&
                    col === cursorCol &&
                    row === cursorRow
                ) {
                    switch (cursorStyle) {
                        case CursorStyle.Block:
                            i.fillRect(x, y, f.charWidth, f.charHeight, fgColor)
                            break
                        case CursorStyle.Underscore:
                            i.fillRect(x, y + f.charHeight - 1, f.charWidth, 1, fgColor)
                            break
                        case CursorStyle.Pipe:
                            i.fillRect(x, y, 1, f.charHeight, fgColor)
                            break
                    }
                }
            }
        }
    }

    export function enable(
        font: image.Font | null = null,
        numberFormat: NumberFormat | null = null,
        cursor: CursorStyle | null = null,
        scrollEnabled: boolean | null = null,
        clearBuffer: boolean = true
    ): void {
        init(font, numberFormat, clearBuffer)
        if (cursor != null) {
            cursorStyle = cursor
        }
        if (scrollEnabled != null) {
            scroll = scrollEnabled
        }
        KeyboardInput.enableKeyboard()
        enabled = true
    }

    export function getColorAtLocation(col: number, row: number): number {
        if (col < 0 || col >= width || row < 0 || row >= height) {
            return 0
        }
        let offset: number = (row * width + col) * formatLength
        let d: number = b.getNumber(format, offset)
        return d >>> (formatLength * 8 - 4)
    }

    export function getCharAtLocation(col: number, row: number): string {
        if (col < 0 || col >= width || row < 0 || row >= height) {
            return ""
        }
        let offset: number = (row * width + col) * formatLength
        let d: number = b.getNumber(format, offset)
        let shifts: number = 32 - formatLength * 8 + 4
        let charCode: number = (d << shifts) >>> shifts
        return String.fromCharCode(charCode)
    }

    export function getCols(): number {
        return width
    }

    export function getRows(): number {
        return height
    }

    export function getCursorCol(): number {
        return cursorCol
    }

    export function getCursorRow(): number {
        return cursorRow
    }

    export function init(
        font: image.Font | null = null,
        numberFormat: NumberFormat | null = null,
        clearBuffer: boolean = true
    ): void {
        if (numberFormat == null) {
            if (format === -1) {
                format = NumberFormat.UInt32LE
            }
        } else {
            format = numberFormat
        }
        formatLength = Buffer.sizeOfNumberFormat(format)
        setFont(font, clearBuffer)
    }

    export function moveCursor(col: number, row: number): void {
        if (col >= 0 &&
            col < width &&
            row >= 0 &&
            row < height
        ) {
            cursorCol = col
            cursorRow = row
        }
    }

    export function moveCursorToNextLine(): void {
        cursorCol = 0
        cursorRow++
        if (cursorRow >= height) {
            if (scroll) {
                scrollBufferUp()
            }
            cursorRow = height - 1
        }
    }

    function scrollBufferUp(): void {
        let rowSize: number = width * formatLength
        b.shift(rowSize)
    }

    export function setChars(
        text: string,
        col: number, row: number,
        color: number = 99,
        wrap: boolean = false
    ): number {
        if (color == 99) {
            color = fgColor
        }
        color <<= (formatLength * 8 - 4)
        let r: number = row
        let c: number = col
        for (let i: number = 0; i < text.length; i++) {
            if (c >= width) {
                if (wrap) {
                    r++
                    c = 0
                } else {
                    break
                }
            }
            if (r >= height) {
                if (scroll) {
                    scrollBufferUp()
                    r = height - 1
                } else {
                    break
                }
            }
            
            let char: string = text.charAt(i)
            if (char === '\n') {
                r++
                c = 0
                continue
            }
            if (char === '\t') {
                c += TAB_WIDTH - ((c + 1) % TAB_WIDTH)
                continue
            }
            let data: number = text.charCodeAt(i)
            data <<= 4
            data >>>= 4
            data |= color
            let offset: number = (r * width + c) * formatLength
            b.setNumber(format, offset, data)
            c++
        }
        if (c >= width) {
            c = 0
            r++
            if (r >= height) {
                if (scroll) {
                    scrollBufferUp()
                }
                r = height - 1
            }
        }
        return r << 16 | c
    }

    export function setCharsAtCursor(
        text: string,
        color: number = 99,
        wrap: boolean = false
    ): void {
        let newLoc: number = setChars(text, cursorCol, cursorRow, color, wrap)
        cursorCol = newLoc & 0xFFFF
        cursorRow = newLoc >>> 16
    }

    export function setCursorStyle(style: CursorStyle): void {
        cursorStyle = style
    }

    export function setColor(color: number): void {
        fgColor = color
    }

    export function setFont(font: image.Font | null = null, clearBuffer: boolean = true): void {
        if (font == null) {
            f = image.font8
        } else {
            f = font
        }
        width = Math.idiv(screen.width, f.charWidth)
        height = Math.idiv(screen.height, f.charHeight)
        if (clearBuffer || b == null) {
            clear()
        }
    }

    export function setNonPrintableCharacters(chars: string): void {
        noPrint = chars
    }

    export function setScroll(scrollEnabled: boolean): void {
        scroll = scrollEnabled
    }

    /* Game loop functions */

    game.onPaint(() => {
        if (enabled) {
            draw(screen)
        }
    })
    
    KeyboardInput.onKeyPressed((key: browserEvents.Key) => {
        if (!enabled) {
            return
        }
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
        if (enabled && noPrint.indexOf(chars) === -1) {
            TextConsole.setCharsAtCursor(chars, 1)
        }
    })
}