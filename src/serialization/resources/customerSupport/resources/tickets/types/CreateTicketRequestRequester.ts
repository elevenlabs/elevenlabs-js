import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketRequestRequesterRequest,
  createTicketRequestRequesterResponse,
} from '../../../../../../api/resources/customerSupport/resources/tickets/types/CreateTicketRequestRequester';
import type { TicketRequesterByEmailRequest as _TicketRequesterByEmailRequest } from '../../../../../types/TicketRequesterByEmailRequest';
import type { TicketRequesterBySlackRequest as _TicketRequesterBySlackRequest } from '../../../../../types/TicketRequesterBySlackRequest';
import type { TicketRequesterByUserIdRequest as _TicketRequesterByUserIdRequest } from '../../../../../types/TicketRequesterByUserIdRequest';

export const CreateTicketRequestRequester: core.serialization.Schema<
  CreateTicketRequestRequester.Raw,
  ElevenLabs.customerSupport.tickets.CreateTicketRequestRequester
> = createTicketRequestRequesterResponse;

export declare namespace CreateTicketRequestRequester {
  export type Raw =
    | CreateTicketRequestRequester.UserId
    | CreateTicketRequestRequester.Email
    | CreateTicketRequestRequester.Slack;

  export interface UserId extends _TicketRequesterByUserIdRequest.Raw {
    type: 'user_id';
  }
  export interface Email extends _TicketRequesterByEmailRequest.Raw {
    type: 'email';
  }
  export interface Slack extends _TicketRequesterBySlackRequest.Raw {
    type: 'slack';
  }
}
