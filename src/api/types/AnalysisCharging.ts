import * as core from '../../core';
import { AnalysisRunningTotal, analysisRunningTotal } from './AnalysisRunningTotal';
import { AnalysisRunSnapshot, analysisRunSnapshot } from './AnalysisRunSnapshot';

/**
 * Cost of running post-call analysis on this conversation.
Present once an analysis pass has run, billed or not.
 */
export interface AnalysisCharging {
  /** Cumulative LLM cost of running post-call analysis on this conversation. */
  total: AnalysisRunningTotal;
  /** LLM cost of the most recent post-call analysis pass on this conversation. */
  lastRun: AnalysisRunSnapshot;
}
/**
 * zurg schema for the AnalysisCharging model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisCharging: core.serialization.Schema<any, AnalysisCharging> =
  core.serialization.object({
    total: core.serialization.lazy(() => analysisRunningTotal),
    lastRun: core.serialization.property(
      'last_run',
      core.serialization.lazy(() => analysisRunSnapshot),
    ),
  });
export const analysisChargingResponse = analysisCharging;
export const analysisChargingRequest = analysisCharging;
