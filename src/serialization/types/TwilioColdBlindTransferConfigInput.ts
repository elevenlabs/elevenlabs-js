import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioColdBlindTransferConfigInputRequest,
  twilioColdBlindTransferConfigInputResponse,
} from '../../api/types/TwilioColdBlindTransferConfigInput';
import type { TwilioColdBlindTransferConfigInputPostDialDigits } from './TwilioColdBlindTransferConfigInputPostDialDigits';
import type { TwilioColdBlindTransferConfigInputTransferDestination } from './TwilioColdBlindTransferConfigInputTransferDestination';

export const TwilioColdBlindTransferConfigInput: core.serialization.Schema<
  TwilioColdBlindTransferConfigInput.Raw,
  ElevenLabs.TwilioColdBlindTransferConfigInput
> = twilioColdBlindTransferConfigInputResponse;

export declare namespace TwilioColdBlindTransferConfigInput {
  export interface Raw {
    transfer_destination: TwilioColdBlindTransferConfigInputTransferDestination.Raw;
    post_dial_digits?: TwilioColdBlindTransferConfigInputPostDialDigits.Raw | null;
  }
}
