import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketSlaPolicyRequestRequest,
  createTicketSlaPolicyRequestResponse,
} from '../../../../../../api/resources/customerSupport/resources/slaPolicies/types/CreateTicketSlaPolicyRequest';
import type { TicketSlaPolicyTargetInput } from '../../../../../types/TicketSlaPolicyTargetInput';

export const CreateTicketSlaPolicyRequest: core.serialization.Schema<
  CreateTicketSlaPolicyRequest.Raw,
  ElevenLabs.customerSupport.slaPolicies.CreateTicketSlaPolicyRequest
> = createTicketSlaPolicyRequestResponse;

export declare namespace CreateTicketSlaPolicyRequest {
  export interface Raw {
    name: string;
    description?: string | null;
    targets: TicketSlaPolicyTargetInput.Raw[];
  }
}
