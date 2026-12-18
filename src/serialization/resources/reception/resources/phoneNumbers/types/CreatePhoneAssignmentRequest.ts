import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createPhoneAssignmentRequestRequest,
  createPhoneAssignmentRequestResponse,
} from '../../../../../../api/resources/reception/resources/phoneNumbers/types/CreatePhoneAssignmentRequest';
import type { ApplicationNumberType } from '../../../../../types/ApplicationNumberType';

export const CreatePhoneAssignmentRequest: core.serialization.Schema<
  CreatePhoneAssignmentRequest.Raw,
  ElevenLabs.reception.phoneNumbers.CreatePhoneAssignmentRequest
> = createPhoneAssignmentRequestResponse as unknown as core.serialization.Schema<
  CreatePhoneAssignmentRequest.Raw,
  ElevenLabs.reception.phoneNumbers.CreatePhoneAssignmentRequest
>;

export declare namespace CreatePhoneAssignmentRequest {
  export interface Raw {
    customer_facing_agent_id: string;
    area_codes?: string[] | null;
    number_type?: ApplicationNumberType.Raw | null;
    idempotency_key?: string | null;
  }
}
