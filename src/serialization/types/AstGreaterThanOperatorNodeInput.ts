import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astGreaterThanOperatorNodeInputRequest,
  astGreaterThanOperatorNodeInputResponse,
} from '../../api/types/AstGreaterThanOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstGreaterThanOperatorNodeInput: core.serialization.Schema<
  AstGreaterThanOperatorNodeInput.Raw,
  ElevenLabs.AstGreaterThanOperatorNodeInput
> = astGreaterThanOperatorNodeInputResponse;

export declare namespace AstGreaterThanOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
