import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiTurnDetectionRequest,
  openAiTurnDetectionResponse,
} from '../../api/types/OpenAiTurnDetection';
import type { Eagerness } from './Eagerness';
import type { TurnDetectionType } from './TurnDetectionType';

export const OpenAiTurnDetection: core.serialization.Schema<
  OpenAiTurnDetection.Raw,
  ElevenLabs.OpenAiTurnDetection
> = openAiTurnDetectionResponse;

export declare namespace OpenAiTurnDetection {
  export interface Raw {
    type?: TurnDetectionType.Raw | null;
    eagerness?: Eagerness.Raw | null;
    create_response?: boolean | null;
    interrupt_response?: boolean | null;
    threshold?: number | null;
    prefix_padding_ms?: number | null;
    silence_duration_ms?: number | null;
    turn_timeout?: number | null;
  }
}
