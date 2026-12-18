import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { leadsProgressRequest, leadsProgressResponse } from '../../api/types/LeadsProgress';

export const LeadsProgress: core.serialization.Schema<LeadsProgress.Raw, ElevenLabs.LeadsProgress> =
  leadsProgressResponse;

export declare namespace LeadsProgress {
  export interface Raw {
    total: number;
    uncalled: number;
    leads_needing_attention: number;
    active: number;
    finished: number;
    finished_by_disposition: Record<string, number>;
  }
}
