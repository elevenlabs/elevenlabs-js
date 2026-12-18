import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstEqualsOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astEqualsOperatorNodeInput = core.serialization.object({});
export const astEqualsOperatorNodeInput: core.serialization.Schema<
  any,
  AstEqualsOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astEqualsOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astEqualsOperatorNodeInputResponse = astEqualsOperatorNodeInput;
export const astEqualsOperatorNodeInputRequest = astEqualsOperatorNodeInput;
