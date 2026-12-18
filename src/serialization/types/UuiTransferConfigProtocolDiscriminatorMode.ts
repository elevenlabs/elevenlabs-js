import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { uuiTransferConfigProtocolDiscriminatorMode } from '../../api/types/UuiTransferConfigProtocolDiscriminatorMode';

export const UuiTransferConfigProtocolDiscriminatorMode: core.serialization.Schema<
  UuiTransferConfigProtocolDiscriminatorMode.Raw,
  ElevenLabs.UuiTransferConfigProtocolDiscriminatorMode
> = uuiTransferConfigProtocolDiscriminatorMode;

export declare namespace UuiTransferConfigProtocolDiscriminatorMode {
  export type Raw = 'prefix' | 'pd_parameter';
}
