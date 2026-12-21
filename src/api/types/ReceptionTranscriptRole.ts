import * as core from '../../core';

export const ReceptionTranscriptRole = {
  Receptionist: 'receptionist',
  Caller: 'caller',
} as const;

export type ReceptionTranscriptRole =
  (typeof ReceptionTranscriptRole)[keyof typeof ReceptionTranscriptRole];

export const receptionTranscriptRole: core.serialization.Schema<any, ReceptionTranscriptRole> =
  core.serialization.enum_(['receptionist', 'caller']);
