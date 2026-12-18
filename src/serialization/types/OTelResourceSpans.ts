import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  oTelResourceSpansRequest,
  oTelResourceSpansResponse,
} from '../../api/types/OTelResourceSpans';
import type { OTelResource } from './OTelResource';
import type { OTelScopeSpans } from './OTelScopeSpans';

export const OTelResourceSpans: core.serialization.Schema<
  OTelResourceSpans.Raw,
  ElevenLabs.OTelResourceSpans
> = oTelResourceSpansResponse;

export declare namespace OTelResourceSpans {
  export interface Raw {
    resource: OTelResource.Raw;
    scopeSpans: OTelScopeSpans.Raw[];
  }
}
