import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstSubtractionOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astSubtractionOperatorNodeInput = core.serialization.object({});
export const astSubtractionOperatorNodeInput: core.serialization.Schema<
  any,
  AstSubtractionOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astSubtractionOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astSubtractionOperatorNodeInputResponse = astSubtractionOperatorNodeInput;
export const astSubtractionOperatorNodeInputRequest = astSubtractionOperatorNodeInput;
