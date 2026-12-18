import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentAvailableToolIdentifierRequest,
  dependentAvailableToolIdentifierResponse,
} from '../../api/types/DependentAvailableToolIdentifier';
import type { DependentAvailableToolIdentifierAccessLevel } from './DependentAvailableToolIdentifierAccessLevel';

export const DependentAvailableToolIdentifier: core.serialization.Schema<
  DependentAvailableToolIdentifier.Raw,
  ElevenLabs.DependentAvailableToolIdentifier
> = dependentAvailableToolIdentifierResponse;

export declare namespace DependentAvailableToolIdentifier {
  export interface Raw {
    id: string;
    name: string;
    created_at_unix_secs: number;
    access_level: DependentAvailableToolIdentifierAccessLevel.Raw;
  }
}
