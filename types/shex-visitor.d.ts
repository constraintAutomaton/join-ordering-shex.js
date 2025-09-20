declare function ShExVisitor(...ctor_args: any[]): {
    runtimeError: (e: any) => never;
    visitSchema: (schema: any, ...args: any[]) => {
        type: string;
    };
    visitPrefixes: (prefixes: any, ...args: any[]) => {};
    visitIRI: (i: any, ...args: any[]) => any;
    visitImports: (imports: any, ...args: any[]) => any;
    visitStartActs: (startActs: any, ...args: any[]) => any;
    visitSemActs: (semActs: any, ...args: any[]) => any[];
    visitSemAct: (semAct: any, label: any, ...args: any[]) => {
        type: string;
    };
    visitShapes: (shapes: any, ...args: any[]) => any;
    visitShapeDecl: (decl: any, ...args: any[]) => any;
    visitShapeExpr: (expr: any, ...args: any[]) => any;
    visitValueExpr: (expr: any, ...args: any[]) => any;
    _visitShapeGroup: (expr: any, ...args: any[]) => {
        type: any;
    };
    visitShapeNot: (expr: any, ...args: any[]) => {
        type: any;
    };
    visitShape: (shape: any, ...args: any[]) => {
        type: string;
    };
    _visitShapeExprList: (ext: any, ...args: any[]) => any;
    visitNodeConstraint: (shape: any, ...args: any[]) => {
        type: string;
    };
    visitShapeRef: (reference: any, ...args: any[]) => string;
    visitShapeExternal: (expr: any, ...args: any[]) => ({
        id: any;
    } | {
        id?: undefined;
    }) & {
        type: string;
    };
    _visitGroup: (expr: any, type: any, ...args: any[]) => any;
    visitTripleConstraint: (expr: any, ...args: any[]) => any;
    visitTripleExpr: (expr: any, ...args: any[]) => any;
    visitExpression: (expr: any, ...args: any[]) => any;
    visitValues: (values: any, ...args: any[]) => any;
    visitStemRange: (t: any, ...args: any[]) => {
        type: any;
        stem: any;
    };
    visitExclusion: (c: any, ...args: any[]) => any;
    visitInclusion: (inclusion: any, ...args: any[]) => string;
    _maybeSet: (obj: any, ret: any, context: any, members: any, ignore: any, ...args: any[]) => any;
    _visitValue: (v: any, ...args: any[]) => any;
    _visitList: (l: any, ...args: any[]) => any;
    _testUnknownAttributes: (obj: any, expected: any, context: any, captureFrame: any) => void;
    _expect: (o: any, p: any, v: any, ...args: any[]) => void;
};
declare class ShExVisitor {
    constructor(...ctor_args: any[]);
    ctor_args: any[];
}
/** create indexes for schema
 */
export function index(schema: any): {
    shapeExprs: {};
    tripleExprs: {};
};
export { ShExVisitor as Visitor };
