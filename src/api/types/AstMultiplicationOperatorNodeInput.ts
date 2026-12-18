import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstMultiplicationOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astMultiplicationOperatorNodeInput = core.serialization.object({});
export const astMultiplicationOperatorNodeInput: core.serialization.Schema<
  any,
  AstMultiplicationOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astMultiplicationOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astMultiplicationOperatorNodeInputResponse = astMultiplicationOperatorNodeInput;
export const astMultiplicationOperatorNodeInputRequest = astMultiplicationOperatorNodeInput;
