import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstLessThanOrEqualsOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astLessThanOrEqualsOperatorNodeInput = core.serialization.object({});
export const astLessThanOrEqualsOperatorNodeInput: core.serialization.Schema<
  any,
  AstLessThanOrEqualsOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astLessThanOrEqualsOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astLessThanOrEqualsOperatorNodeInputResponse = astLessThanOrEqualsOperatorNodeInput;
export const astLessThanOrEqualsOperatorNodeInputRequest = astLessThanOrEqualsOperatorNodeInput;
