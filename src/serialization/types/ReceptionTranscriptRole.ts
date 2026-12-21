import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionTranscriptRole } from '../../api/types/ReceptionTranscriptRole';

export const ReceptionTranscriptRole: core.serialization.Schema<
  ReceptionTranscriptRole.Raw,
  ElevenLabs.ReceptionTranscriptRole
> = receptionTranscriptRole;

export declare namespace ReceptionTranscriptRole {
  export type Raw = 'receptionist' | 'caller';
}
