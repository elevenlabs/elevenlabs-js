import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstDivisionOperatorNodeInput {
  left: AstNodeInput;
  right: AstNodeInput;
}
const _astDivisionOperatorNodeInput = core.serialization.object({});
export const astDivisionOperatorNodeInput: core.serialization.Schema<
  any,
  AstDivisionOperatorNodeInput
> = core.serialization.lazyObject(() =>
  _astDivisionOperatorNodeInput.extend(
    core.serialization.object({
      left: core.serialization.lazy(() => astNodeInput),
      right: core.serialization.lazy(() => astNodeInput),
    }),
  ),
);
export const astDivisionOperatorNodeInputResponse = astDivisionOperatorNodeInput;
export const astDivisionOperatorNodeInputRequest = astDivisionOperatorNodeInput;
