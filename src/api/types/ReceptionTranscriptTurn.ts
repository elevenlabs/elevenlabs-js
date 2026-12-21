import * as core from '../../core';
import { ReceptionTranscriptRole, receptionTranscriptRole } from './ReceptionTranscriptRole';

export interface ReceptionTranscriptTurn {
  role: ReceptionTranscriptRole;
  message: string;
  timeInCallSecs: number;
}
/**
 * zurg schema for the ReceptionTranscriptTurn model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionTranscriptTurn: core.serialization.Schema<any, ReceptionTranscriptTurn> =
  core.serialization.object({
    role: core.serialization.lazy(() => receptionTranscriptRole),
    message: core.serialization.string(),
    timeInCallSecs: core.serialization.property('time_in_call_secs', core.serialization.number()),
  });
export const receptionTranscriptTurnResponse = receptionTranscriptTurn;
export const receptionTranscriptTurnRequest = receptionTranscriptTurn;
