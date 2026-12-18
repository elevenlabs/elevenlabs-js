import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { procedureType } from '../../api/types/ProcedureType';

export const ProcedureType: core.serialization.Schema<ProcedureType.Raw, ElevenLabs.ProcedureType> =
  procedureType;

export declare namespace ProcedureType {
  export type Raw = 'free_form' | 'deterministic' | 'folder';
}
