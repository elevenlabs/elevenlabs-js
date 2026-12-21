import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioTransferInputRequest,
  twilioTransferInputResponse,
} from '../../api/types/TwilioTransferInput';
import type { TwilioTransferInputConfig } from './TwilioTransferInputConfig';

export const TwilioTransferInput: core.serialization.Schema<
  TwilioTransferInput.Raw,
  ElevenLabs.TwilioTransferInput
> = twilioTransferInputResponse;

export declare namespace TwilioTransferInput {
  export interface Raw {
    config: TwilioTransferInputConfig.Raw;
  }
}
