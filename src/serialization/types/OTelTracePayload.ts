import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  oTelTracePayloadRequest,
  oTelTracePayloadResponse,
} from '../../api/types/OTelTracePayload';
import type { OTelResourceSpans } from './OTelResourceSpans';

export const OTelTracePayload: core.serialization.Schema<
  OTelTracePayload.Raw,
  ElevenLabs.OTelTracePayload
> = oTelTracePayloadResponse;

export declare namespace OTelTracePayload {
  export interface Raw {
    resourceSpans: OTelResourceSpans.Raw[];
  }
}
