import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dtmfInputConfigRequest, dtmfInputConfigResponse } from '../../api/types/DtmfInputConfig';

export const DtmfInputConfig: core.serialization.Schema<
  DtmfInputConfig.Raw,
  ElevenLabs.DtmfInputConfig
> = dtmfInputConfigResponse;

export declare namespace DtmfInputConfig {
  export interface Raw {
    dtmf_input_timeout?: number | null;
    hash_terminator?: boolean | null;
    redact_input?: boolean | null;
  }
}
