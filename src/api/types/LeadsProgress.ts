import * as core from '../../core';

export interface LeadsProgress {
  total: number;
  /** Unfinished leads whose first call hasn't been placed yet. */
  uncalled: number;
  /** Unfinished leads whose next call an attention item holds back. */
  leadsNeedingAttention: number;
  /** Other unfinished leads: a call under way, awaiting analysis or a follow-up. */
  active: number;
  /** Leads that won't be called again. */
  finished: number;
  /** Finished leads by why they finished. Missing keys mean none. */
  finishedByDisposition: Record<string, number>;
}
/**
 * zurg schema for the LeadsProgress model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const leadsProgress: core.serialization.Schema<any, LeadsProgress> =
  core.serialization.object({
    total: core.serialization.number(),
    uncalled: core.serialization.number(),
    leadsNeedingAttention: core.serialization.property(
      'leads_needing_attention',
      core.serialization.number(),
    ),
    active: core.serialization.number(),
    finished: core.serialization.number(),
    finishedByDisposition: core.serialization.property(
      'finished_by_disposition',
      core.serialization.record(core.serialization.string(), core.serialization.number()),
    ),
  });
export const leadsProgressResponse = leadsProgress;
export const leadsProgressRequest = leadsProgress;
