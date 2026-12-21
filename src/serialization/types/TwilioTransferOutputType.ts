import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { twilioTransferOutputType } from '../../api/types/TwilioTransferOutputType';

export const TwilioTransferOutputType: core.serialization.Schema<
  TwilioTransferOutputType.Raw,
  ElevenLabs.TwilioTransferOutputType
> = twilioTransferOutputType;

export declare namespace TwilioTransferOutputType {
  export type Raw = 'twilio';
}
