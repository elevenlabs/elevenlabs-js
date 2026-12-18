import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionProcedureResponseRequest,
  receptionProcedureResponseResponse,
} from '../../api/types/ReceptionProcedureResponse';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionProcedureResponse: core.serialization.Schema<
  ReceptionProcedureResponse.Raw,
  ElevenLabs.ReceptionProcedureResponse
> = receptionProcedureResponseResponse;

export declare namespace ReceptionProcedureResponse {
  export interface Raw {
    name: StrippedStr;
    trigger: StrippedStr;
    body?: string | null;
    id?: string | null;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
    source_key?: string | null;
    missing_tools?: string[] | null;
  }
}
