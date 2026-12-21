import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astEqualsOperatorNodeInputRequest,
  astEqualsOperatorNodeInputResponse,
} from '../../api/types/AstEqualsOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstEqualsOperatorNodeInput: core.serialization.Schema<
  AstEqualsOperatorNodeInput.Raw,
  ElevenLabs.AstEqualsOperatorNodeInput
> = astEqualsOperatorNodeInputResponse;

export declare namespace AstEqualsOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
