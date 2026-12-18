import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astLessThanOrEqualsOperatorNodeInputRequest,
  astLessThanOrEqualsOperatorNodeInputResponse,
} from '../../api/types/AstLessThanOrEqualsOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstLessThanOrEqualsOperatorNodeInput: core.serialization.Schema<
  AstLessThanOrEqualsOperatorNodeInput.Raw,
  ElevenLabs.AstLessThanOrEqualsOperatorNodeInput
> = astLessThanOrEqualsOperatorNodeInputResponse;

export declare namespace AstLessThanOrEqualsOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
