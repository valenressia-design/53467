grammar Grammar39568_20;

// Reglas Sintácticas
program : simpleStatement* EOF ;

simpleStatement 
    : assignmentStatement 
    | outputStatement 
    ;

assignmentStatement : ID '=' constant ';' #AssignStmt ;

outputStatement : 'output' '(' TEXT ')' ';' #OutputStmt ;

constant 
    : NUMBER 
    | TEXT 
    ;

// Reglas Léxicas
ID     : [a-zA-Z] [a-zA-Z0-9_]* ;
NUMBER : [0-9]+ ;
TEXT   : '"' ~('"')* '"' ;
WS     : [ \t\r\n]+ -> skip ;