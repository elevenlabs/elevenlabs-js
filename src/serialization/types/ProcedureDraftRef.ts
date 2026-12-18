import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  procedureDraftRefRequest,
  procedureDraftRefResponse,
} from '../../api/types/ProcedureDraftRef';

export const ProcedureDraftRef: core.serialization.Schema<
  ProcedureDraftRef.Raw,
  ElevenLabs.ProcedureDraftRef
> = procedureDraftRefResponse;

export declare namespace ProcedureDraftRef {
  export interface Raw {
    procedure_id: string;
    version_id?: unknown | null;
  }
}
