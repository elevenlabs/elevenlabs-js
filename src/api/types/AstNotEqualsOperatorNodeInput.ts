import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstNotEqualsOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astNotEqualsOperatorNodeInput = core.serialization.object({});
export const astNotEqualsOperatorNodeInput: core.serialization.Schema<
  any,
  AstNotEqualsOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astNotEqualsOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astNotEqualsOperatorNodeInputResponse = astNotEqualsOperatorNodeInput;
export const astNotEqualsOperatorNodeInputRequest = astNotEqualsOperatorNodeInput;
