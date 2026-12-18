import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureVisibilityInputRequest,
  procedureVisibilityInputResponse,
} from '../../api/types/ProcedureVisibilityInput';
import type { AstNodeInput } from './AstNodeInput';

export const ProcedureVisibilityInput: core.serialization.Schema<
  ProcedureVisibilityInput.Raw,
  ElevenLabs.ProcedureVisibilityInput
> = procedureVisibilityInputResponse;

export declare namespace ProcedureVisibilityInput {
  export interface Raw {
    expression: AstNodeInput.Raw;
  }
}
