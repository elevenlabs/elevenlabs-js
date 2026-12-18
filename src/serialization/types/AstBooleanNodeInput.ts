import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astBooleanNodeInputRequest,
  astBooleanNodeInputResponse,
} from '../../api/types/AstBooleanNodeInput';

export const AstBooleanNodeInput: core.serialization.Schema<
  AstBooleanNodeInput.Raw,
  ElevenLabs.AstBooleanNodeInput
> = astBooleanNodeInputResponse;

export declare namespace AstBooleanNodeInput {
  export interface Raw {
    value: boolean;
  }
}
