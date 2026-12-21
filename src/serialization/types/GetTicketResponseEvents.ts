import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getTicketResponseEventsItem } from '../../api/types/GetTicketResponseEventsItem';
import type { GetTicketResponseEventsItem } from './GetTicketResponseEventsItem';

export const GetTicketResponseEvents: core.serialization.Schema<
  GetTicketResponseEvents.Raw,
  ElevenLabs.GetTicketResponseEvents
> = core.serialization.list(core.serialization.lazy(() => getTicketResponseEventsItem));

export declare namespace GetTicketResponseEvents {
  export type Raw = GetTicketResponseEventsItem.Raw[];
}
