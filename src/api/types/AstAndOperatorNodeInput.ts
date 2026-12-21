import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstAndOperatorNodeInput {
  /** Child nodes of the logical operator. */
  children: AstNodeInput[];
}
const _astAndOperatorNodeInput = core.serialization.object({});
export const astAndOperatorNodeInput: core.serialization.Schema<any, AstAndOperatorNodeInput> =
  core.serialization.lazyObject(() =>
    _astAndOperatorNodeInput.extend(
      core.serialization.object({
        children: core.serialization.list(core.serialization.lazy(() => astNodeInput)),
      }),
    ),
  );
export const astAndOperatorNodeInputResponse = astAndOperatorNodeInput;
export const astAndOperatorNodeInputRequest = astAndOperatorNodeInput;
