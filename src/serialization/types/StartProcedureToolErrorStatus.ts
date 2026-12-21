import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { startProcedureToolErrorStatus } from '../../api/types/StartProcedureToolErrorStatus';

export const StartProcedureToolErrorStatus: core.serialization.Schema<
  StartProcedureToolErrorStatus.Raw,
  ElevenLabs.StartProcedureToolErrorStatus
> = startProcedureToolErrorStatus;

export declare namespace StartProcedureToolErrorStatus {
  export type Raw = 'not_found' | 'invalid_name' | 'already_active';
}
