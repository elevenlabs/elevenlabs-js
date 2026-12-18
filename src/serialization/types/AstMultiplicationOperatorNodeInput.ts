import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astMultiplicationOperatorNodeInputRequest,
  astMultiplicationOperatorNodeInputResponse,
} from '../../api/types/AstMultiplicationOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstMultiplicationOperatorNodeInput: core.serialization.Schema<
  AstMultiplicationOperatorNodeInput.Raw,
  ElevenLabs.AstMultiplicationOperatorNodeInput
> = astMultiplicationOperatorNodeInputResponse;

export declare namespace AstMultiplicationOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
