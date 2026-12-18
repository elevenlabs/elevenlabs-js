import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astNotEqualsOperatorNodeInputRequest,
  astNotEqualsOperatorNodeInputResponse,
} from '../../api/types/AstNotEqualsOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstNotEqualsOperatorNodeInput: core.serialization.Schema<
  AstNotEqualsOperatorNodeInput.Raw,
  ElevenLabs.AstNotEqualsOperatorNodeInput
> = astNotEqualsOperatorNodeInputResponse;

export declare namespace AstNotEqualsOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
