import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentAvailableAgentIdentifierRequest,
  dependentAvailableAgentIdentifierResponse,
} from '../../api/types/DependentAvailableAgentIdentifier';
import type { DependentAvailableAgentIdentifierAccessLevel } from './DependentAvailableAgentIdentifierAccessLevel';

export const DependentAvailableAgentIdentifier: core.serialization.Schema<
  DependentAvailableAgentIdentifier.Raw,
  ElevenLabs.DependentAvailableAgentIdentifier
> = dependentAvailableAgentIdentifierResponse;

export declare namespace DependentAvailableAgentIdentifier {
  export interface Raw {
    referenced_resource_ids?: string[] | null;
    id: string;
    name: string;
    created_at_unix_secs: number;
    access_level: DependentAvailableAgentIdentifierAccessLevel.Raw;
  }
}
