import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureVisibilityOutputRequest,
  procedureVisibilityOutputResponse,
} from '../../api/types/ProcedureVisibilityOutput';
import type { AstNodeOutput } from './AstNodeOutput';

export const ProcedureVisibilityOutput: core.serialization.Schema<
  ProcedureVisibilityOutput.Raw,
  ElevenLabs.ProcedureVisibilityOutput
> = procedureVisibilityOutputResponse;

export declare namespace ProcedureVisibilityOutput {
  export interface Raw {
    expression: AstNodeOutput.Raw;
  }
}
