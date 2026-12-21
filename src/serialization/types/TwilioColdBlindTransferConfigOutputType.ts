import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { twilioColdBlindTransferConfigOutputType } from '../../api/types/TwilioColdBlindTransferConfigOutputType';

export const TwilioColdBlindTransferConfigOutputType: core.serialization.Schema<
  TwilioColdBlindTransferConfigOutputType.Raw,
  ElevenLabs.TwilioColdBlindTransferConfigOutputType
> = twilioColdBlindTransferConfigOutputType;

export declare namespace TwilioColdBlindTransferConfigOutputType {
  export type Raw = 'twilio_cold_blind_transfer';
}
