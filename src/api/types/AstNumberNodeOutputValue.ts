import * as core from '../../core';

/**
 * Value of this literal.
 */
export type AstNumberNodeOutputValue = number | number;

export const astNumberNodeOutputValue: core.serialization.Schema<any, AstNumberNodeOutputValue> =
  core.serialization.undiscriminatedUnion([
    core.serialization.number(),
    core.serialization.number(),
  ]);
export const astNumberNodeOutputValueResponse = astNumberNodeOutputValue;
export const astNumberNodeOutputValueRequest = astNumberNodeOutputValue;
