import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentIntegrationConnectionIdentifierRequest,
  dependentIntegrationConnectionIdentifierResponse,
} from '../../api/types/DependentIntegrationConnectionIdentifier';

export const DependentIntegrationConnectionIdentifier: core.serialization.Schema<
  DependentIntegrationConnectionIdentifier.Raw,
  ElevenLabs.DependentIntegrationConnectionIdentifier
> = dependentIntegrationConnectionIdentifierResponse;

export declare namespace DependentIntegrationConnectionIdentifier {
  export interface Raw {
    id: string;
    name: string;
  }
}
