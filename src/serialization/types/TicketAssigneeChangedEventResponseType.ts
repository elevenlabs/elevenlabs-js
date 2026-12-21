import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketAssigneeChangedEventResponseType } from '../../api/types/TicketAssigneeChangedEventResponseType';

export const TicketAssigneeChangedEventResponseType: core.serialization.Schema<
  TicketAssigneeChangedEventResponseType.Raw,
  ElevenLabs.TicketAssigneeChangedEventResponseType
> = ticketAssigneeChangedEventResponseType;

export declare namespace TicketAssigneeChangedEventResponseType {
  export type Raw = 'assignee_changed';
}
