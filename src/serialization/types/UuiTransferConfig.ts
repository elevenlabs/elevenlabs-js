import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  uuiTransferConfigRequest,
  uuiTransferConfigResponse,
} from '../../api/types/UuiTransferConfig';
import type { UuiTransferConfigProtocolDiscriminatorMode } from './UuiTransferConfigProtocolDiscriminatorMode';

export const UuiTransferConfig: core.serialization.Schema<
  UuiTransferConfig.Raw,
  ElevenLabs.UuiTransferConfig
> = uuiTransferConfigResponse;

export declare namespace UuiTransferConfig {
  export interface Raw {
    data: string;
    protocol_discriminator?: string | null;
    protocol_discriminator_mode?: UuiTransferConfigProtocolDiscriminatorMode.Raw | null;
  }
}
