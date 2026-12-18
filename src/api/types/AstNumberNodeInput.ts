import * as core from '../../core';
import { AstNumberNodeInputValue, astNumberNodeInputValue } from './AstNumberNodeInputValue';

export interface AstNumberNodeInput {
  /** Value of this literal. */
  value: AstNumberNodeInputValue;
}
/**
 * zurg schema for the AstNumberNodeInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astNumberNodeInput: core.serialization.Schema<any, AstNumberNodeInput> =
  core.serialization.object({
    value: core.serialization.lazy(() => astNumberNodeInputValue),
  });
export const astNumberNodeInputResponse = astNumberNodeInput;
export const astNumberNodeInputRequest = astNumberNodeInput;
