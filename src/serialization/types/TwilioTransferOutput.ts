import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioTransferOutputRequest,
  twilioTransferOutputResponse,
} from '../../api/types/TwilioTransferOutput';
import type { TwilioTransferOutputConfig } from './TwilioTransferOutputConfig';
import type { TwilioTransferOutputType } from './TwilioTransferOutputType';

export const TwilioTransferOutput: core.serialization.Schema<
  TwilioTransferOutput.Raw,
  ElevenLabs.TwilioTransferOutput
> = twilioTransferOutputResponse as unknown as core.serialization.Schema<
  TwilioTransferOutput.Raw,
  ElevenLabs.TwilioTransferOutput
>;

export declare namespace TwilioTransferOutput {
  export interface Raw {
    type: TwilioTransferOutputType.Raw;
    config: TwilioTransferOutputConfig.Raw;
  }
}
