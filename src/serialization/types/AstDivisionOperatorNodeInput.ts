import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astDivisionOperatorNodeInputRequest,
  astDivisionOperatorNodeInputResponse,
} from '../../api/types/AstDivisionOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstDivisionOperatorNodeInput: core.serialization.Schema<
  AstDivisionOperatorNodeInput.Raw,
  ElevenLabs.AstDivisionOperatorNodeInput
> = astDivisionOperatorNodeInputResponse;

export declare namespace AstDivisionOperatorNodeInput {
  export interface Raw {
    left: AstNodeInput.Raw;
    right: AstNodeInput.Raw;
  }
}
