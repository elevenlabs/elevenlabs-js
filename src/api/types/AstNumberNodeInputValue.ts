import * as core from '../../core';

/**
 * Value of this literal.
 */
export type AstNumberNodeInputValue = number | number;

export const astNumberNodeInputValue: core.serialization.Schema<any, AstNumberNodeInputValue> =
  core.serialization.undiscriminatedUnion([
    core.serialization.number(),
    core.serialization.number(),
  ]);
export const astNumberNodeInputValueResponse = astNumberNodeInputValue;
export const astNumberNodeInputValueRequest = astNumberNodeInputValue;
