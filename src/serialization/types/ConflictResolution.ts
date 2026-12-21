import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conflictResolutionRequest,
  conflictResolutionResponse,
} from '../../api/types/ConflictResolution';
import type { ConflictResolutionChoice } from './ConflictResolutionChoice';

export const ConflictResolution: core.serialization.Schema<
  ConflictResolution.Raw,
  ElevenLabs.ConflictResolution
> = conflictResolutionResponse;

export declare namespace ConflictResolution {
  export interface Raw {
    conflict_id: string;
    choice: ConflictResolutionChoice.Raw;
    custom_value?: string | null;
  }
}
