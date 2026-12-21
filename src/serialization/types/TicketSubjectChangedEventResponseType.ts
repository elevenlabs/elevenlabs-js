import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ticketSubjectChangedEventResponseType } from '../../api/types/TicketSubjectChangedEventResponseType';

export const TicketSubjectChangedEventResponseType: core.serialization.Schema<
  TicketSubjectChangedEventResponseType.Raw,
  ElevenLabs.TicketSubjectChangedEventResponseType
> = ticketSubjectChangedEventResponseType;

export declare namespace TicketSubjectChangedEventResponseType {
  export type Raw = 'subject_changed';
}
