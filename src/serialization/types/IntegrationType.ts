import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { integrationType } from '../../api/types/IntegrationType';

export const IntegrationType: core.serialization.Schema<
  IntegrationType.Raw,
  ElevenLabs.IntegrationType
> = integrationType;

export declare namespace IntegrationType {
  export type Raw = 'mcp_server' | 'mcp_integration';
}
