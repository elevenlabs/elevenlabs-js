import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketSecondaryAssigneeChangedEventResponseRequest,
  ticketSecondaryAssigneeChangedEventResponseResponse,
} from '../../api/types/TicketSecondaryAssigneeChangedEventResponse';
import type { TicketEventVisibility } from './TicketEventVisibility';
import type { TicketSecondaryAssigneeChangedEventResponseAfter } from './TicketSecondaryAssigneeChangedEventResponseAfter';
import type { TicketSecondaryAssigneeChangedEventResponseAuthor } from './TicketSecondaryAssigneeChangedEventResponseAuthor';
import type { TicketSecondaryAssigneeChangedEventResponseBefore } from './TicketSecondaryAssigneeChangedEventResponseBefore';
import type { TicketSecondaryAssigneeChangedEventResponseType } from './TicketSecondaryAssigneeChangedEventResponseType';

export const TicketSecondaryAssigneeChangedEventResponse: core.serialization.Schema<
  TicketSecondaryAssigneeChangedEventResponse.Raw,
  ElevenLabs.TicketSecondaryAssigneeChangedEventResponse
> = ticketSecondaryAssigneeChangedEventResponseResponse as unknown as core.serialization.Schema<
  TicketSecondaryAssigneeChangedEventResponse.Raw,
  ElevenLabs.TicketSecondaryAssigneeChangedEventResponse
>;

export declare namespace TicketSecondaryAssigneeChangedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketSecondaryAssigneeChangedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketSecondaryAssigneeChangedEventResponseType.Raw;
    before: TicketSecondaryAssigneeChangedEventResponseBefore.Raw | null;
    after: TicketSecondaryAssigneeChangedEventResponseAfter.Raw | null;
  }
}
