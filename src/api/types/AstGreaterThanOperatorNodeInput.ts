import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstGreaterThanOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astGreaterThanOperatorNodeInput = core.serialization.object({});
export const astGreaterThanOperatorNodeInput: core.serialization.Schema<
  any,
  AstGreaterThanOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astGreaterThanOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astGreaterThanOperatorNodeInputResponse = astGreaterThanOperatorNodeInput;
export const astGreaterThanOperatorNodeInputRequest = astGreaterThanOperatorNodeInput;
