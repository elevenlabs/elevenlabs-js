import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ticketAssigneeChangedEventResponseRequest,
  ticketAssigneeChangedEventResponseResponse,
} from '../../api/types/TicketAssigneeChangedEventResponse';
import type { TicketAssigneeChangedEventResponseAfter } from './TicketAssigneeChangedEventResponseAfter';
import type { TicketAssigneeChangedEventResponseAuthor } from './TicketAssigneeChangedEventResponseAuthor';
import type { TicketAssigneeChangedEventResponseBefore } from './TicketAssigneeChangedEventResponseBefore';
import type { TicketAssigneeChangedEventResponseType } from './TicketAssigneeChangedEventResponseType';
import type { TicketEventVisibility } from './TicketEventVisibility';

export const TicketAssigneeChangedEventResponse: core.serialization.Schema<
  TicketAssigneeChangedEventResponse.Raw,
  ElevenLabs.TicketAssigneeChangedEventResponse
> = ticketAssigneeChangedEventResponseResponse as unknown as core.serialization.Schema<
  TicketAssigneeChangedEventResponse.Raw,
  ElevenLabs.TicketAssigneeChangedEventResponse
>;

export declare namespace TicketAssigneeChangedEventResponse {
  export interface Raw {
    id: string;
    visibility: TicketEventVisibility.Raw;
    author: TicketAssigneeChangedEventResponseAuthor.Raw;
    created_at_unix_secs: number;
    type: TicketAssigneeChangedEventResponseType.Raw;
    before: TicketAssigneeChangedEventResponseBefore.Raw | null;
    after: TicketAssigneeChangedEventResponseAfter.Raw | null;
  }
}
