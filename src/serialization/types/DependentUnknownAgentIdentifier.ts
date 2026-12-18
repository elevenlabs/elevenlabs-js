import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentUnknownAgentIdentifierRequest,
  dependentUnknownAgentIdentifierResponse,
} from '../../api/types/DependentUnknownAgentIdentifier';

export const DependentUnknownAgentIdentifier: core.serialization.Schema<
  DependentUnknownAgentIdentifier.Raw,
  ElevenLabs.DependentUnknownAgentIdentifier
> = dependentUnknownAgentIdentifierResponse;

export declare namespace DependentUnknownAgentIdentifier {
  export interface Raw {
    referenced_resource_ids?: string[] | null;
    id: string;
  }
}
