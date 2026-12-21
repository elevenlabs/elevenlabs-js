import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conflictResolutionChoice } from '../../api/types/ConflictResolutionChoice';

export const ConflictResolutionChoice: core.serialization.Schema<
  ConflictResolutionChoice.Raw,
  ElevenLabs.ConflictResolutionChoice
> = conflictResolutionChoice;

export declare namespace ConflictResolutionChoice {
  export type Raw = 'source' | 'target' | 'custom';
}
