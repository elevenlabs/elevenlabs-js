import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  reassignPhoneRequestRequest,
  reassignPhoneRequestResponse,
} from '../../../../../../api/resources/reception/resources/phoneNumbers/types/ReassignPhoneRequest';

export const ReassignPhoneRequest: core.serialization.Schema<
  ReassignPhoneRequest.Raw,
  ElevenLabs.reception.phoneNumbers.ReassignPhoneRequest
> = reassignPhoneRequestResponse as unknown as core.serialization.Schema<
  ReassignPhoneRequest.Raw,
  ElevenLabs.reception.phoneNumbers.ReassignPhoneRequest
>;

export declare namespace ReassignPhoneRequest {
  export interface Raw {
    customer_facing_agent_id: string;
  }
}
