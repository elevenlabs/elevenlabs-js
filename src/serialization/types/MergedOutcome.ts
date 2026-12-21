import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { mergedOutcomeRequest, mergedOutcomeResponse } from '../../api/types/MergedOutcome';

export const MergedOutcome: core.serialization.Schema<MergedOutcome.Raw, ElevenLabs.MergedOutcome> =
  mergedOutcomeResponse;

export declare namespace MergedOutcome {
  export interface Raw {
    version_id: string;
    at: number;
    by_user_id: string | null;
  }
}
