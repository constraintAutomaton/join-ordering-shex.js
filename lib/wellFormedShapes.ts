import type { Shape, ShapeDecl } from "shexj";
import { Visitor } from "@shexjs/visitor";
import { type Result, result, error, isError } from "result-interface";
export function isWellFormed(shapes: Shape[]): boolean {
  return true;
}

export function cardinalityRule(shapes: Shape[]): boolean {
  const shapeInfo: Map<string, {shape:Shape, info:IConstraintInformation[]}> = new Map();
  const faillure:Map<string, string> = new Map();
  for(const shape of shapes){
    const infoResult = constraintInformation(shape);
    if(isError(infoResult)){
      //faillure.set(shape.)
    }
  } 
  return true;
}

export function constraintInformation(
  shape: Shape|ShapeDecl
): Result<IConstraintInformation[], string[]> {
  const visitor = Visitor();
  const cardinalities: IConstraintInformation[] = [];
  const invalidity: string[] = [];
  visitor.visitTripleConstraint = (el, ..._arg) => {
    console.log(el);
    const predicate = el.predicate;
    if (predicate === undefined) {
      invalidity.push(`${JSON.stringify(el)} does not have a predicate`);
      return el;
    }
    const min = el.min ?? 1;
    const max = el.max ?? 1;
    let shapeConstraint = el.valueExpr;
    if (shapeConstraint !== undefined) {
      /// if shapeConstraint is a string then it is a shape constraint a not another type of constraint
      shapeConstraint =
        typeof shapeConstraint === "string" ? shapeConstraint : undefined;
    }
    const cardinality: IConstraintInformation = {
      predicate,
      min,
      max,
      shapeConstraint,
    };
    cardinalities.push(cardinality);
    return el;
  };
  
  visitor.visitShape(shape);
  if (invalidity.length !== 0) {
    return error(invalidity);
  }
  return result(cardinalities);
}

interface IConstraintInformation {
  predicate: string;
  min: number;
  max: number;
  shapeConstraint?: string;
}
