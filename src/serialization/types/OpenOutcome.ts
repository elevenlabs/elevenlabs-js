import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openOutcomeRequest, openOutcomeResponse } from '../../api/types/OpenOutcome';

export const OpenOutcome: core.serialization.Schema<OpenOutcome.Raw, ElevenLabs.OpenOutcome> =
  openOutcomeResponse;

export declare namespace OpenOutcome {
  export interface Raw {}
}
