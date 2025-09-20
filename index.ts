import { Visitor } from "@shexjs/visitor";
import { constraintInformation } from "./lib/wellFormedShapes";
import type { Schema, Shape } from "shexj";

const visitor = Visitor();

const schema: Schema = {
  "type" : "Schema",
  "@context" : "http://www.w3.org/ns/shex.jsonld",
  "shapes" : [
    {
      "type" : "ShapeDecl",
      "id" : "http://school.example/#enrolleeAge",
      "shapeExpr" : {
        "type" : "NodeConstraint",
        "datatype" : "http://www.w3.org/2001/XMLSchema#integer",
        "mininclusive" : 13,
        "maxinclusive" : 20
      }
    },
    {
      "type" : "ShapeDecl",
      "id" : "http://school.example/#Enrollee",
      "shapeExpr" : {
        "type" : "Shape",
        "expression" : {
          "type" : "EachOf",
          "expressions" : [
            {
              "type" : "TripleConstraint",
              "predicate" : "http://xmlns.com/foaf/0.1/age",
              "valueExpr" : "http://school.example/#enrolleeAge"
            },
            {
              "predicate" : "http://ex.example/#hasGuardian",
              "valueExpr" : {
                "type" : "NodeConstraint",
                "nodeKind" : "iri"
              },
              "min" : 1,
              "max" : 2,
              "type" : "TripleConstraint"
            }
          ]
        }
      }
    }
  ]
};

const shapes: Shape[] = [];
visitor.visitShape = (el, ..._arg) => {
  shapes.push(el);
  return el;
};

visitor.visitSchema(schema);
const cardinalities = constraintInformation(shapes[0]!);
console.log(cardinalities);
/** 
const visitor = Visitor(); 
visitor.visitTripleConstraint = (el, ...arg) =>{
  console.log(el);
  return el;
}
const res = visitor.visitSchema(
    {
  "type" : "Schema",
  "@context" : "http://www.w3.org/ns/shex.jsonld",
  "shapes" : [
    {
      "type" : "ShapeDecl",
      "id" : "http://school.example/#enrolleeAge",
      "shapeExpr" : {
        "type" : "NodeConstraint",
        "datatype" : "http://www.w3.org/2001/XMLSchema#integer",
        "mininclusive" : 13,
        "maxinclusive" : 20
      }
    },
    {
      "type" : "ShapeDecl",
      "id" : "http://school.example/#Enrollee",
      "shapeExpr" : {
        "type" : "Shape",
        "expression" : {
          "type" : "EachOf",
          "expressions" : [
            {
              "type" : "TripleConstraint",
              "predicate" : "http://xmlns.com/foaf/0.1/age",
              "valueExpr" : "http://school.example/#enrolleeAge"
            },
            {
              "predicate" : "http://ex.example/#hasGuardian",
              "valueExpr" : {
                "type" : "NodeConstraint",
                "nodeKind" : "iri"
              },
              "min" : 1,
              "max" : 2,
              "type" : "TripleConstraint"
            }
          ]
        }
      }
    }
  ]
});
//console.log(res);
*/
