import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  receptionUpdateProcedureRequestRequest,
  receptionUpdateProcedureRequestResponse,
} from '../../../../../../../../api/resources/reception/resources/receptionists/resources/procedures/types/ReceptionUpdateProcedureRequest';
import type { StrippedStr } from '../../../../../../../../api/types/StrippedStr';

export const ReceptionUpdateProcedureRequest: core.serialization.Schema<
  ReceptionUpdateProcedureRequest.Raw,
  ElevenLabs.reception.receptionists.procedures.ReceptionUpdateProcedureRequest
> = receptionUpdateProcedureRequestResponse as unknown as core.serialization.Schema<
  ReceptionUpdateProcedureRequest.Raw,
  ElevenLabs.reception.receptionists.procedures.ReceptionUpdateProcedureRequest
>;

export declare namespace ReceptionUpdateProcedureRequest {
  export interface Raw {
    name: StrippedStr;
    trigger: StrippedStr;
    body?: string | null;
  }
}
