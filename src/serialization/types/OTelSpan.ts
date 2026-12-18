import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oTelSpanRequest, oTelSpanResponse } from '../../api/types/OTelSpan';
import type { OTelAttribute } from './OTelAttribute';
import type { OTelStatus } from './OTelStatus';

export const OTelSpan: core.serialization.Schema<OTelSpan.Raw, ElevenLabs.OTelSpan> =
  oTelSpanResponse;

export declare namespace OTelSpan {
  export interface Raw {
    traceId: string;
    spanId: string;
    parentSpanId?: string | null;
    name: string;
    kind: number;
    startTimeUnixNano: string;
    endTimeUnixNano: string;
    attributes: OTelAttribute.Raw[];
    status: OTelStatus.Raw;
  }
}
