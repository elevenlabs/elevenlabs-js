import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstAdditionOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astAdditionOperatorNodeInput = core.serialization.object({});
export const astAdditionOperatorNodeInput: core.serialization.Schema<
  any,
  AstAdditionOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astAdditionOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astAdditionOperatorNodeInputResponse = astAdditionOperatorNodeInput;
export const astAdditionOperatorNodeInputRequest = astAdditionOperatorNodeInput;
