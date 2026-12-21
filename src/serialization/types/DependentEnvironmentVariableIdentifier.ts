import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentEnvironmentVariableIdentifierRequest,
  dependentEnvironmentVariableIdentifierResponse,
} from '../../api/types/DependentEnvironmentVariableIdentifier';

export const DependentEnvironmentVariableIdentifier: core.serialization.Schema<
  DependentEnvironmentVariableIdentifier.Raw,
  ElevenLabs.DependentEnvironmentVariableIdentifier
> = dependentEnvironmentVariableIdentifierResponse;

export declare namespace DependentEnvironmentVariableIdentifier {
  export interface Raw {
    id: string;
    label: string;
  }
}
