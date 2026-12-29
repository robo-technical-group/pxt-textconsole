namespace TextConsole {
    let b: Buffer = null
    let f: image.Font = null
    let format: NumberFormat = -1
    let formatLength: number = 0
    let height: number = 0
    let width: number = 0

    export function draw(i: Image): void {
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
                if (d === 0) {
                    continue
                }
                let color: number = d >>> (formatLength * 8 - 4)
                let shifts: number = 32 - formatLength * 8 + 4
                let charCode: number = (d << shifts) >>> shifts
                let x: number = col * f.charWidth
                let y: number = row * f.charHeight
                i.print(String.fromCharCode(charCode), x, y, color, f)
            }
        }
    }

    export function getCols(): number {
        return width
    }

    export function getRows(): number {
        return height
    }

    export function init(
        font: image.Font | null = null,
        numberFormat: NumberFormat | null = null
    ): void {
        if (numberFormat == null) {
            format = NumberFormat.UInt32LE
        } else {
            format = numberFormat
        }
        formatLength = Buffer.sizeOfNumberFormat(format)
        setFont(font)
    }

    export function setChars(
        text: string,
        col: number, row: number,
        color: number = 1,
        wrap: boolean = false
    ): void {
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
                break
            }
            let data: number = text.charCodeAt(i)
            data <<= 4
            data >>>= 4
            data |= color
            let offset: number = (r * width + c) * formatLength
            b.setNumber(format, offset, data)
            c++
        }
    }

    export function setFont(font: image.Font | null = null) {
        if (font == null) {
            f = image.font8
        } else {
            f = font
        }
        width = Math.idiv(screen.width, f.charWidth)
        height = Math.idiv(screen.height, f.charHeight)
        b = Buffer.create(width * height * formatLength)
    }
}