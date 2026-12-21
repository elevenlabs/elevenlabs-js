import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { oTelStatusRequest, oTelStatusResponse } from '../../api/types/OTelStatus';

export const OTelStatus: core.serialization.Schema<OTelStatus.Raw, ElevenLabs.OTelStatus> =
  oTelStatusResponse;

export declare namespace OTelStatus {
  export interface Raw {
    code: number;
    message?: string | null;
  }
}
