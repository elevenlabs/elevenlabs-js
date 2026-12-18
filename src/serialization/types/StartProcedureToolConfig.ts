import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  startProcedureToolConfigRequest,
  startProcedureToolConfigResponse,
} from '../../api/types/StartProcedureToolConfig';
import type { StartProcedureToolConfigProceduresValue } from './StartProcedureToolConfigProceduresValue';

export const StartProcedureToolConfig: core.serialization.Schema<
  StartProcedureToolConfig.Raw,
  ElevenLabs.StartProcedureToolConfig
> = startProcedureToolConfigResponse;

export declare namespace StartProcedureToolConfig {
  export interface Raw {
    procedures?: Record<string, StartProcedureToolConfigProceduresValue.Raw> | null;
  }
}
