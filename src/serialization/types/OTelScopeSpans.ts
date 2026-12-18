import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oTelScopeSpansRequest, oTelScopeSpansResponse } from '../../api/types/OTelScopeSpans';
import type { OTelScope } from './OTelScope';
import type { OTelSpan } from './OTelSpan';

export const OTelScopeSpans: core.serialization.Schema<
  OTelScopeSpans.Raw,
  ElevenLabs.OTelScopeSpans
> = oTelScopeSpansResponse;

export declare namespace OTelScopeSpans {
  export interface Raw {
    scope: OTelScope.Raw;
    spans: OTelSpan.Raw[];
  }
}
