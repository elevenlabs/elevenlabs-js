import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { experimentAssignmentSource } from '../../api/types/ExperimentAssignmentSource';

export const ExperimentAssignmentSource: core.serialization.Schema<
  ExperimentAssignmentSource.Raw,
  ElevenLabs.ExperimentAssignmentSource
> = experimentAssignmentSource;

export declare namespace ExperimentAssignmentSource {
  export type Raw = 'server_branch' | 'client_declared';
}
