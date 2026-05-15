import Grammar39568_20Visitor from './generated/Grammar39568_20Visitor.js';

export default class CustomVisitor extends Grammar39568_20Visitor {
    constructor() {
        super();
        this.memory = new Map(); // Memoria para las variables
    }

    // Ejecuta las asignaciones: ID = constante;
    visitAssignStmt(ctx) {
        const id = ctx.ID().getText();
        const value = ctx.constant().getText().replace(/"/g, ''); // Quita comillas si es texto
        this.memory.set(id, value);
        console.log(`[Interpretación] Asignando: ${id} = ${value}`);
        return null;
    }

    // Ejecuta los outputs: output("texto");
    visitOutputStmt(ctx) {
        const text = ctx.TEXT().getText().replace(/"/g, '');
        console.log(`[Interpretación] SALIDA: ${text}`);
        return null;
    }
}