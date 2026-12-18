import * as core from '../../core';

export const TicketSubjectChangedEventResponseType = {
  SubjectChanged: 'subject_changed',
} as const;

export type TicketSubjectChangedEventResponseType =
  (typeof TicketSubjectChangedEventResponseType)[keyof typeof TicketSubjectChangedEventResponseType];

export const ticketSubjectChangedEventResponseType: core.serialization.Schema<
  any,
  TicketSubjectChangedEventResponseType
> = core.serialization.stringLiteral('subject_changed');
