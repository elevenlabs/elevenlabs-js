import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionProcedureRequest,
  receptionProcedureResponse1,
} from '../../api/types/ReceptionProcedure';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionProcedure: core.serialization.Schema<
  ReceptionProcedure.Raw,
  ElevenLabs.ReceptionProcedure
> = receptionProcedureResponse1;

export declare namespace ReceptionProcedure {
  export interface Raw {
    name: StrippedStr;
    trigger: StrippedStr;
    body?: string | null;
    id?: string | null;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
    source_key?: string | null;
  }
}
