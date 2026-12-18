import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstConditionalOperatorNodeInput {
  condition: AstNodeInput;
  trueExpression: AstNodeInput;
  falseExpression: AstNodeInput;
}
const _astConditionalOperatorNodeInput = core.serialization.object({});
export const astConditionalOperatorNodeInput: core.serialization.Schema<
  any,
  AstConditionalOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astConditionalOperatorNodeInput.extend(
    core.serialization.object({
      condition: core.serialization.lazy(() => astNodeInput),
      trueExpression: core.serialization.lazy(() => astNodeInput),
      falseExpression: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astConditionalOperatorNodeInputResponse = astConditionalOperatorNodeInput;
export const astConditionalOperatorNodeInputRequest = astConditionalOperatorNodeInput;
