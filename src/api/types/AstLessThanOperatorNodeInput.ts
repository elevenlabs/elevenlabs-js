import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstLessThanOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astLessThanOperatorNodeInput = core.serialization.object({});
export const astLessThanOperatorNodeInput: core.serialization.Schema<
  any,
  AstLessThanOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astLessThanOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astLessThanOperatorNodeInputResponse = astLessThanOperatorNodeInput;
export const astLessThanOperatorNodeInputRequest = astLessThanOperatorNodeInput;
