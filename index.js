import fs from 'fs';
import antlr4 from 'antlr4';
import Grammar39568_20Lexer from './generated/Grammar39568_20Lexer.js';
import Grammar39568_20Parser from './generated/Grammar39568_20Parser.js';
import CustomVisitor from './CustomVisitor.js';

function main() {
    // 1. LEER EL ARCHIVO (Asegúrate de guardarlo antes con Ctrl+S)
    const input = fs.readFileSync('input.txt', 'utf8');
    const chars = new antlr4.InputStream(input);
    
    // 2. CONFIGURAR ANALIZADORES
    const lexer = new Grammar39568_20Lexer(chars);
    const tokens = new antlr4.CommonTokenStream(lexer);
    tokens.fill(); 
    
    const parser = new Grammar39568_20Parser(tokens);
    const tree = parser.program();

    // 3. TABLA DE LEXEMAS Y TOKENS (Personalizada con nombres claros)
    console.log("--- TABLA DE LEXEMAS Y TOKENS ---");
    tokens.tokens.forEach(t => {
        if (t.type !== -1) { 
            let nombreToken = "";

            // 1. Si ANTLR le dio un nombre simbólico (como ID, NUMBER, TEXT), lo usamos
            if (Grammar39568_20Lexer.symbolicNames && Grammar39568_20Lexer.symbolicNames[t.type]) {
                nombreToken = Grammar39568_20Lexer.symbolicNames[t.type];
            } 
            // 2. Si no tiene nombre (porque es un símbolo directo '=' o ';'), se lo asignamos nosotros por su texto
            else {
                const lexema = t.text.trim();
                switch (lexema) {
                    case '=':       nombreToken = 'ASSIGN'; break;
                    case ';':       nombreToken = 'SEMI'; break;
                    case '(':       nombreToken = 'LPAREN'; break;
                    case ')':       nombreToken = 'RPAREN'; break;
                    case 'output':  nombreToken = 'OUTPUT_KEYWORD'; break;
                    default:        nombreToken = 'TOKEN_' + t.type; // Por si acaso
                }
            }
            
            console.log(`Lexema: [${t.text.replace(/\n/g, "\\n")}]  <->  Token: ${nombreToken}`);
        }
    });

    // 4. ANÁLISIS SINTÁCTICO Y ÁRBOL
    if (parser.syntaxErrorsCount > 0) {
        console.error(`\nSe encontraron ${parser.syntaxErrorsCount} errores de sintaxis.`);
    } else {
        console.log("\n--- ÁRBOL DE ANÁLISIS SINTÁCTICO ---");
        // Mostramos el árbol en formato texto [cite: 473]
        console.log(tree.toStringTree(parser.ruleNames));

        // 5. INTERPRETACIÓN (Ejecución)
        console.log("\n--- EJECUCIÓN DEL CÓDIGO ---");
        const visitor = new CustomVisitor();
        visitor.visit(tree);
    }
}

main();