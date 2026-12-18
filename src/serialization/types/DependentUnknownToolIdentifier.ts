import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentUnknownToolIdentifierRequest,
  dependentUnknownToolIdentifierResponse,
} from '../../api/types/DependentUnknownToolIdentifier';

export const DependentUnknownToolIdentifier: core.serialization.Schema<
  DependentUnknownToolIdentifier.Raw,
  ElevenLabs.DependentUnknownToolIdentifier
> = dependentUnknownToolIdentifierResponse;

export declare namespace DependentUnknownToolIdentifier {
  export interface Raw {
    id: string;
  }
}
