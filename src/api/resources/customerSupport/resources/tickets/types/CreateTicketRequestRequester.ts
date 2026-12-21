import * as core from '../../../../../../core';
import {
  TicketRequesterByUserIdRequest as _TicketRequesterByUserIdRequest,
  ticketRequesterByUserIdRequest,
} from '../../../../../types/TicketRequesterByUserIdRequest';
import {
  TicketRequesterByEmailRequest as _TicketRequesterByEmailRequest,
  ticketRequesterByEmailRequest,
} from '../../../../../types/TicketRequesterByEmailRequest';
import {
  TicketRequesterBySlackRequest as _TicketRequesterBySlackRequest,
  ticketRequesterBySlackRequest,
} from '../../../../../types/TicketRequesterBySlackRequest';

export type CreateTicketRequestRequester =
  | CreateTicketRequestRequester.UserId
  | CreateTicketRequestRequester.Email
  | CreateTicketRequestRequester.Slack;

export namespace CreateTicketRequestRequester {
  export interface UserId extends _TicketRequesterByUserIdRequest {
    type: 'user_id';
  }
  export interface Email extends _TicketRequesterByEmailRequest {
    type: 'email';
  }
  export interface Slack extends _TicketRequesterBySlackRequest {
    type: 'slack';
  }
}

export const createTicketRequestRequester: core.serialization.Schema<
  any,
  CreateTicketRequestRequester
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  user_id: core.serialization.lazyObject(
    () => ticketRequesterByUserIdRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  email: core.serialization.lazyObject(
    () => ticketRequesterByEmailRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  slack: core.serialization.lazyObject(
    () => ticketRequesterBySlackRequest as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const createTicketRequestRequesterResponse = createTicketRequestRequester;
export const createTicketRequestRequesterRequest = createTicketRequestRequester;
