import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigInputTurnDetectionRequest,
  openAiSessionConfigInputTurnDetectionResponse,
} from '../../api/types/OpenAiSessionConfigInputTurnDetection';
import type { OpenAiTurnDetection } from './OpenAiTurnDetection';

export const OpenAiSessionConfigInputTurnDetection: core.serialization.Schema<
  OpenAiSessionConfigInputTurnDetection.Raw,
  ElevenLabs.OpenAiSessionConfigInputTurnDetection
> = openAiSessionConfigInputTurnDetectionResponse;

export declare namespace OpenAiSessionConfigInputTurnDetection {
  export type Raw = OpenAiTurnDetection.Raw | string;
}
