import * as core from '../../core';
import {
  ExperimentAssignmentSource,
  experimentAssignmentSource,
} from './ExperimentAssignmentSource';

/**
 * Experiment membership recorded on a conversation.
 */
export interface ExperimentAssignment {
  /** Experiment key. */
  key: string;
  /** Variant identifier: the branch id for server_branch, or the client-supplied variant for client_declared. */
  variant: string;
  source: ExperimentAssignmentSource;
  /** The AgentExperiment id, when the assignment maps to a registered experiment. */
  experimentId?: string;
}
/**
 * zurg schema for the ExperimentAssignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const experimentAssignment: core.serialization.Schema<any, ExperimentAssignment> =
  core.serialization.object({
    key: core.serialization.string(),
    variant: core.serialization.string(),
    source: core.serialization.lazy(() => experimentAssignmentSource),
    experimentId: core.serialization.property(
      'experiment_id',
      core.serialization.string().optional(),
    ),
  });
export const experimentAssignmentResponse = experimentAssignment;
export const experimentAssignmentRequest = experimentAssignment;
