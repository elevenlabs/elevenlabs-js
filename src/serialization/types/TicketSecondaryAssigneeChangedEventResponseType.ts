import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketSecondaryAssigneeChangedEventResponseType } from '../../api/types/TicketSecondaryAssigneeChangedEventResponseType';

export const TicketSecondaryAssigneeChangedEventResponseType: core.serialization.Schema<
  TicketSecondaryAssigneeChangedEventResponseType.Raw,
  ElevenLabs.TicketSecondaryAssigneeChangedEventResponseType
> = ticketSecondaryAssigneeChangedEventResponseType;

export declare namespace TicketSecondaryAssigneeChangedEventResponseType {
  export type Raw = 'secondary_assignee_changed';
}
