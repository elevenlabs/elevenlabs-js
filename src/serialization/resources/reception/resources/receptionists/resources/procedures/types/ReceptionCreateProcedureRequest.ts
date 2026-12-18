import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  receptionCreateProcedureRequestRequest,
  receptionCreateProcedureRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/receptionists/resources/procedures/types/ReceptionCreateProcedureRequest';
import type { StrippedStr } from '../../../../../../../../api/types/StrippedStr';

export const ReceptionCreateProcedureRequest: core.serialization.Schema<
  ReceptionCreateProcedureRequest.Raw,
  ElevenLabs.reception.receptionists.procedures.ReceptionCreateProcedureRequest
> = receptionCreateProcedureRequestResponse as unknown as core.serialization.Schema<
  ReceptionCreateProcedureRequest.Raw,
  ElevenLabs.reception.receptionists.procedures.ReceptionCreateProcedureRequest
>;

export declare namespace ReceptionCreateProcedureRequest {
  export interface Raw {
    name: StrippedStr;
    trigger: StrippedStr;
    body?: string | null;
  }
}
