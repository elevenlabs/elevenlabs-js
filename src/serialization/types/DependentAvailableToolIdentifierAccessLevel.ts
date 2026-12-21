import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dependentAvailableToolIdentifierAccessLevel } from '../../api/types/DependentAvailableToolIdentifierAccessLevel';

export const DependentAvailableToolIdentifierAccessLevel: core.serialization.Schema<
  DependentAvailableToolIdentifierAccessLevel.Raw,
  ElevenLabs.DependentAvailableToolIdentifierAccessLevel
> = dependentAvailableToolIdentifierAccessLevel;

export declare namespace DependentAvailableToolIdentifierAccessLevel {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
