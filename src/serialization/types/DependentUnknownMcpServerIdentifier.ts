import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dependentUnknownMcpServerIdentifierRequest,
  dependentUnknownMcpServerIdentifierResponse,
} from '../../api/types/DependentUnknownMcpServerIdentifier';

export const DependentUnknownMcpServerIdentifier: core.serialization.Schema<
  DependentUnknownMcpServerIdentifier.Raw,
  ElevenLabs.DependentUnknownMcpServerIdentifier
> = dependentUnknownMcpServerIdentifierResponse;

export declare namespace DependentUnknownMcpServerIdentifier {
  export interface Raw {
    id: string;
  }
}
