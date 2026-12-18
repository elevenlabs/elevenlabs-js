import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astAndOperatorNodeInputRequest,
  astAndOperatorNodeInputResponse,
} from '../../api/types/AstAndOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstAndOperatorNodeInput: core.serialization.Schema<
  AstAndOperatorNodeInput.Raw,
  ElevenLabs.AstAndOperatorNodeInput
> = astAndOperatorNodeInputResponse;

export declare namespace AstAndOperatorNodeInput {
  export interface Raw {
    children: AstNodeInput.Raw[];
  }
}
