import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentAvailableMcpServerIdentifierRequest,
  dependentAvailableMcpServerIdentifierResponse,
} from '../../api/types/DependentAvailableMcpServerIdentifier';
import type { DependentAvailableMcpServerIdentifierAccessLevel } from './DependentAvailableMcpServerIdentifierAccessLevel';

export const DependentAvailableMcpServerIdentifier: core.serialization.Schema<
  DependentAvailableMcpServerIdentifier.Raw,
  ElevenLabs.DependentAvailableMcpServerIdentifier
> = dependentAvailableMcpServerIdentifierResponse;

export declare namespace DependentAvailableMcpServerIdentifier {
  export interface Raw {
    id: string;
    name: string;
    created_at_unix_secs: number;
    access_level: DependentAvailableMcpServerIdentifierAccessLevel.Raw;
  }
}
