import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createTicketMessageResponseRequest,
  createTicketMessageResponseResponse,
} from '../../api/types/CreateTicketMessageResponse';
import type { TicketMessageEventResponse } from './TicketMessageEventResponse';

export const CreateTicketMessageResponse: core.serialization.Schema<
  CreateTicketMessageResponse.Raw,
  ElevenLabs.CreateTicketMessageResponse
> = createTicketMessageResponseResponse;

export declare namespace CreateTicketMessageResponse {
  export interface Raw {
    ticket_id: string;
    event: TicketMessageEventResponse.Raw;
  }
}
