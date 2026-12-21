import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { endProcedureToolErrorStatus } from '../../api/types/EndProcedureToolErrorStatus';

export const EndProcedureToolErrorStatus: core.serialization.Schema<
  EndProcedureToolErrorStatus.Raw,
  ElevenLabs.EndProcedureToolErrorStatus
> = endProcedureToolErrorStatus;

export declare namespace EndProcedureToolErrorStatus {
  export type Raw = 'not_found' | 'invalid_id' | 'not_active';
}
