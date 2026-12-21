import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioColdBlindTransferConfigOutputRequest,
  twilioColdBlindTransferConfigOutputResponse,
} from '../../api/types/TwilioColdBlindTransferConfigOutput';
import type { TwilioColdBlindTransferConfigOutputPostDialDigits } from './TwilioColdBlindTransferConfigOutputPostDialDigits';
import type { TwilioColdBlindTransferConfigOutputTransferDestination } from './TwilioColdBlindTransferConfigOutputTransferDestination';
import type { TwilioColdBlindTransferConfigOutputType } from './TwilioColdBlindTransferConfigOutputType';

export const TwilioColdBlindTransferConfigOutput: core.serialization.Schema<
  TwilioColdBlindTransferConfigOutput.Raw,
  ElevenLabs.TwilioColdBlindTransferConfigOutput
> = twilioColdBlindTransferConfigOutputResponse as unknown as core.serialization.Schema<
  TwilioColdBlindTransferConfigOutput.Raw,
  ElevenLabs.TwilioColdBlindTransferConfigOutput
>;

export declare namespace TwilioColdBlindTransferConfigOutput {
  export interface Raw {
    transfer_destination: TwilioColdBlindTransferConfigOutputTransferDestination.Raw;
    post_dial_digits: TwilioColdBlindTransferConfigOutputPostDialDigits.Raw | null;
    type: TwilioColdBlindTransferConfigOutputType.Raw;
  }
}
