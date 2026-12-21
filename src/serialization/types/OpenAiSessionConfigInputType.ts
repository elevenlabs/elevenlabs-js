import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAiSessionConfigInputType } from '../../api/types/OpenAiSessionConfigInputType';

export const OpenAiSessionConfigInputType: core.serialization.Schema<
  OpenAiSessionConfigInputType.Raw,
  ElevenLabs.OpenAiSessionConfigInputType
> = openAiSessionConfigInputType;

export declare namespace OpenAiSessionConfigInputType {
  export type Raw = 'realtime';
}
