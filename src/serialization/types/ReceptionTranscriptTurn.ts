import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionTranscriptTurnRequest,
  receptionTranscriptTurnResponse,
} from '../../api/types/ReceptionTranscriptTurn';
import type { ReceptionTranscriptRole } from './ReceptionTranscriptRole';

export const ReceptionTranscriptTurn: core.serialization.Schema<
  ReceptionTranscriptTurn.Raw,
  ElevenLabs.ReceptionTranscriptTurn
> = receptionTranscriptTurnResponse;

export declare namespace ReceptionTranscriptTurn {
  export interface Raw {
    role: ReceptionTranscriptRole.Raw;
    message: string;
    time_in_call_secs: number;
  }
}
