import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  experimentAssignmentRequest,
  experimentAssignmentResponse,
} from '../../api/types/ExperimentAssignment';
import type { ExperimentAssignmentSource } from './ExperimentAssignmentSource';

export const ExperimentAssignment: core.serialization.Schema<
  ExperimentAssignment.Raw,
  ElevenLabs.ExperimentAssignment
> = experimentAssignmentResponse;

export declare namespace ExperimentAssignment {
  export interface Raw {
    key: string;
    variant: string;
    source: ExperimentAssignmentSource.Raw;
    experiment_id?: string | null;
  }
}
