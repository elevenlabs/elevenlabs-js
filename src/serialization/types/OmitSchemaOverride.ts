import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  omitSchemaOverrideRequest,
  omitSchemaOverrideResponse,
} from '../../api/types/OmitSchemaOverride';

export const OmitSchemaOverride: core.serialization.Schema<
  OmitSchemaOverride.Raw,
  ElevenLabs.OmitSchemaOverride
> = omitSchemaOverrideResponse;

export declare namespace OmitSchemaOverride {
  export interface Raw {}
}
