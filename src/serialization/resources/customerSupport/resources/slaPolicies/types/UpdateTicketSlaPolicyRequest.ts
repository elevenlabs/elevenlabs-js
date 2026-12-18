import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateTicketSlaPolicyRequestRequest,
  updateTicketSlaPolicyRequestResponse,
} from '../../../../../../api/resources/customerSupport/resources/slaPolicies/types/UpdateTicketSlaPolicyRequest';
import type { TicketSlaPolicyTargetInput } from '../../../../../types/TicketSlaPolicyTargetInput';

export const UpdateTicketSlaPolicyRequest: core.serialization.Schema<
  UpdateTicketSlaPolicyRequest.Raw,
  ElevenLabs.customerSupport.slaPolicies.UpdateTicketSlaPolicyRequest
> = updateTicketSlaPolicyRequestResponse;

export declare namespace UpdateTicketSlaPolicyRequest {
  export interface Raw {
    name?: string | null;
    description?: string | null;
    targets?: TicketSlaPolicyTargetInput.Raw[] | null;
    archived?: boolean | null;
  }
}
