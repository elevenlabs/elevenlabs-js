import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astLessThanOperatorNodeInputRequest,
  astLessThanOperatorNodeInputResponse,
} from '../../api/types/AstLessThanOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstLessThanOperatorNodeInput: core.serialization.Schema<
  AstLessThanOperatorNodeInput.Raw,
  ElevenLabs.AstLessThanOperatorNodeInput
> = astLessThanOperatorNodeInputResponse;

export declare namespace AstLessThanOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
