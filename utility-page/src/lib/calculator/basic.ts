export type CalcResult =
  | { ok: true; value: number }
  | { ok: false; error: string }

type Token = string

/**
 * Tokenize the raw display string into numbers and operators.
 * Accepts × ÷ − (the button glyphs) as well as * / - so either input works.
 */
function tokenize(input: string): Token[] {
    const normalized = input
        // Replace the button glyphs (x ÷ −) with standard operators (* / -) and remove any whitespace
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/\s+/g, '')

        // Match numbers (including decimals) and operators, including parentheses
        // The regex matches:
        //  \d+\.?\d* : one or more digits, optionally followed by a decimal point and zero or more digits (for decimals)
        //  [+\-*/()] : any of the operators +, -, *, /, or parentheses
    const tokens = normalized.match(/\d+\.?\d*|[+\-*/()]/g)
    return tokens ?? []
}

/**
 * Evaluate a basic arithmetic expression.
 * Supports + - * /, parentheses, unary minus, decimals.
 * % is handled in the component as "divide by 100".
 */
export function evaluate(expression: string): CalcResult {
    const tokens = tokenize(expression)

    if (tokens.length === 0) {
        return { ok: false, error: 'Empty expression' }
  }

    // Recursive descent parser implementation
    let position = 0

    // Peek at the current token
    function peek(): Token | undefined {
        return tokens[position]
    }

    // Consume the current token and move to the next one
    function consume(): Token {
        const token = tokens[position++]
        // If the token is undefined, it means we've reached the end of the tokens array unexpectedly
        if (token === undefined) {
            throw new Error('Unexpected end of expression')
        }  
        return token
    }

    // Parse an expression, which consists of terms separated by + or -
    function parseSumSub(): number {
        let value = parseMulDiv()
        while (peek() === '+' || peek() === '-') {
        const op = consume()
        const rhs = parseMulDiv()
        value = op === '+' ? value + rhs : value - rhs
        }
        return value
    }

    // Parse a term, which consists of factors separated by * or /
    function parseMulDiv(): number {
        let value = parseFactor()
        while (peek() === '*' || peek() === '/') {
        const op = consume() // Consume the operator
        const rhs = parseFactor()
        // Check for division by zero
        if (op === '/' && rhs === 0) {
            throw new Error('Division by zero')
        }
        // Perform the operation whether it's multiplication or division
        value = op === '*' ? value * rhs : value / rhs
        }
        return value
    }

    // Parse a factor, which can be a number, a parenthesized expression, or a unary operator
    function parseFactor(): number {
        const token = peek()

        if (token === undefined) {
        throw new Error('Unexpected end of expression')
        }

        if (token === '(') {
        consume()
        const value = parseSumSub()
        if (peek() !== ')') {
            throw new Error('Missing closing parenthesis')
        }
        consume()
        return value
        }

        // Handle unary operators 
        //      Ex.: -5 or +3
        if (token === '-') {
        consume()
        return -parseFactor()
        }

        if (token === '+') {
        consume()
        return parseFactor()
        }

        const num = Number(token)
        if (Number.isNaN(num)) {
        throw new Error(`Unexpected token: ${token}`)
        }
        consume()
        return num
    }

    try {
        const value = parseSumSub()
        if (position < tokens.length) {
        throw new Error(`Unexpected token: ${tokens[position]}`)
        }
        if (!Number.isFinite(value)) {
        return { ok: false, error: 'Result is not a finite number' }
        }
        return { ok: true, value }
    } catch (e) {
        return { ok: false, error: (e as Error).message }
    }
}