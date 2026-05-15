// Generated from Grammar39568_20.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';


const serializedATN = [4,0,9,62,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,
7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,1,0,1,0,1,1,1,1,1,2,1,2,1,2,1,2,1,2,
1,2,1,2,1,3,1,3,1,4,1,4,1,5,1,5,5,5,37,8,5,10,5,12,5,40,9,5,1,6,4,6,43,8,
6,11,6,12,6,44,1,7,1,7,5,7,49,8,7,10,7,12,7,52,9,7,1,7,1,7,1,8,4,8,57,8,
8,11,8,12,8,58,1,8,1,8,0,0,9,1,1,3,2,5,3,7,4,9,5,11,6,13,7,15,8,17,9,1,0,
5,2,0,65,90,97,122,4,0,48,57,65,90,95,95,97,122,1,0,48,57,1,0,34,34,3,0,
9,10,13,13,32,32,65,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,0,7,1,0,0,0,0,9,
1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,1,0,0,0,1,19,1,0,0,0,
3,21,1,0,0,0,5,23,1,0,0,0,7,30,1,0,0,0,9,32,1,0,0,0,11,34,1,0,0,0,13,42,
1,0,0,0,15,46,1,0,0,0,17,56,1,0,0,0,19,20,5,61,0,0,20,2,1,0,0,0,21,22,5,
59,0,0,22,4,1,0,0,0,23,24,5,111,0,0,24,25,5,117,0,0,25,26,5,116,0,0,26,27,
5,112,0,0,27,28,5,117,0,0,28,29,5,116,0,0,29,6,1,0,0,0,30,31,5,40,0,0,31,
8,1,0,0,0,32,33,5,41,0,0,33,10,1,0,0,0,34,38,7,0,0,0,35,37,7,1,0,0,36,35,
1,0,0,0,37,40,1,0,0,0,38,36,1,0,0,0,38,39,1,0,0,0,39,12,1,0,0,0,40,38,1,
0,0,0,41,43,7,2,0,0,42,41,1,0,0,0,43,44,1,0,0,0,44,42,1,0,0,0,44,45,1,0,
0,0,45,14,1,0,0,0,46,50,5,34,0,0,47,49,8,3,0,0,48,47,1,0,0,0,49,52,1,0,0,
0,50,48,1,0,0,0,50,51,1,0,0,0,51,53,1,0,0,0,52,50,1,0,0,0,53,54,5,34,0,0,
54,16,1,0,0,0,55,57,7,4,0,0,56,55,1,0,0,0,57,58,1,0,0,0,58,56,1,0,0,0,58,
59,1,0,0,0,59,60,1,0,0,0,60,61,6,8,0,0,61,18,1,0,0,0,5,0,38,44,50,58,1,6,
0,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

export default class Grammar39568_20Lexer extends antlr4.Lexer {

    static grammarFileName = "Grammar39568_20.g4";
    static channelNames = [ "DEFAULT_TOKEN_CHANNEL", "HIDDEN" ];
	static modeNames = [ "DEFAULT_MODE" ];
	static literalNames = [ null, "'='", "';'", "'output'", "'('", "')'" ];
	static symbolicNames = [ null, null, null, null, null, null, "ID", "NUMBER", 
                          "TEXT", "WS" ];
	static ruleNames = [ "T__0", "T__1", "T__2", "T__3", "T__4", "ID", "NUMBER", 
                      "TEXT", "WS" ];

    constructor(input) {
        super(input)
        this._interp = new antlr4.atn.LexerATNSimulator(this, atn, decisionsToDFA, new antlr4.atn.PredictionContextCache());
    }
}

Grammar39568_20Lexer.EOF = antlr4.Token.EOF;
Grammar39568_20Lexer.T__0 = 1;
Grammar39568_20Lexer.T__1 = 2;
Grammar39568_20Lexer.T__2 = 3;
Grammar39568_20Lexer.T__3 = 4;
Grammar39568_20Lexer.T__4 = 5;
Grammar39568_20Lexer.ID = 6;
Grammar39568_20Lexer.NUMBER = 7;
Grammar39568_20Lexer.TEXT = 8;
Grammar39568_20Lexer.WS = 9;



