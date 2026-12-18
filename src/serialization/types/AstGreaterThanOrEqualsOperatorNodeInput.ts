import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astGreaterThanOrEqualsOperatorNodeInputRequest,
  astGreaterThanOrEqualsOperatorNodeInputResponse,
} from '../../api/types/AstGreaterThanOrEqualsOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstGreaterThanOrEqualsOperatorNodeInput: core.serialization.Schema<
  AstGreaterThanOrEqualsOperatorNodeInput.Raw,
  ElevenLabs.AstGreaterThanOrEqualsOperatorNodeInput
> = astGreaterThanOrEqualsOperatorNodeInputResponse;

export declare namespace AstGreaterThanOrEqualsOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
