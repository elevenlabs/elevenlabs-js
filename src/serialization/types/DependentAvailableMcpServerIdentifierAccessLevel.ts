import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dependentAvailableMcpServerIdentifierAccessLevel } from '../../api/types/DependentAvailableMcpServerIdentifierAccessLevel';

export const DependentAvailableMcpServerIdentifierAccessLevel: core.serialization.Schema<
  DependentAvailableMcpServerIdentifierAccessLevel.Raw,
  ElevenLabs.DependentAvailableMcpServerIdentifierAccessLevel
> = dependentAvailableMcpServerIdentifierAccessLevel;

export declare namespace DependentAvailableMcpServerIdentifierAccessLevel {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
