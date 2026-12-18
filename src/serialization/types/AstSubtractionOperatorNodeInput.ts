import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astSubtractionOperatorNodeInputRequest,
  astSubtractionOperatorNodeInputResponse,
} from '../../api/types/AstSubtractionOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstSubtractionOperatorNodeInput: core.serialization.Schema<
  AstSubtractionOperatorNodeInput.Raw,
  ElevenLabs.AstSubtractionOperatorNodeInput
> = astSubtractionOperatorNodeInputResponse;

export declare namespace AstSubtractionOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
