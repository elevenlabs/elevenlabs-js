import * as core from '../../core';
import { AstNodeInput, astNodeInput } from './AstNodeInput';

export interface AstOrOperatorNodeInput {
  /** Child nodes of the logical operator. */
  children: AstNodeInput[];
}
const _astOrOperatorNodeInput = core.serialization.object({});
export const astOrOperatorNodeInput: core.serialization.Schema<any, AstOrOperatorNodeInput> =
  core.serialization.lazyObject(() =>
    _astOrOperatorNodeInput.extend(
      core.serialization.object({
        children: core.serialization.list(core.serialization.lazy(() => astNodeInput)),
      }),
    ),
  );
export const astOrOperatorNodeInputResponse = astOrOperatorNodeInput;
export const astOrOperatorNodeInputRequest = astOrOperatorNodeInput;
