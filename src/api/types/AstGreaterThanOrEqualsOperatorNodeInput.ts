import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstGreaterThanOrEqualsOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astGreaterThanOrEqualsOperatorNodeInput = core.serialization.object({});
export const astGreaterThanOrEqualsOperatorNodeInput: core.serialization.Schema<
  any,
  AstGreaterThanOrEqualsOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astGreaterThanOrEqualsOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astGreaterThanOrEqualsOperatorNodeInputResponse =
  astGreaterThanOrEqualsOperatorNodeInput;
export const astGreaterThanOrEqualsOperatorNodeInputRequest =
  astGreaterThanOrEqualsOperatorNodeInput;
