import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  playDtmfToolConfigRequest,
  playDtmfToolConfigResponse,
} from '../../api/types/PlayDtmfToolConfig';

export const PlayDtmfToolConfig: core.serialization.Schema<
  PlayDtmfToolConfig.Raw,
  ElevenLabs.PlayDtmfToolConfig
> = playDtmfToolConfigResponse;

export declare namespace PlayDtmfToolConfig {
  export interface Raw {
    use_out_of_band_dtmf?: boolean | null;
    suppress_turn_after_dtmf?: boolean | null;
  }
}
