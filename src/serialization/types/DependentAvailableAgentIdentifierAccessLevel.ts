import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dependentAvailableAgentIdentifierAccessLevel } from '../../api/types/DependentAvailableAgentIdentifierAccessLevel';

export const DependentAvailableAgentIdentifierAccessLevel: core.serialization.Schema<
  DependentAvailableAgentIdentifierAccessLevel.Raw,
  ElevenLabs.DependentAvailableAgentIdentifierAccessLevel
> = dependentAvailableAgentIdentifierAccessLevel;

export declare namespace DependentAvailableAgentIdentifierAccessLevel {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
