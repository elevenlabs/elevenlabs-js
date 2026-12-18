import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAiSessionConfigOutputType } from '../../api/types/OpenAiSessionConfigOutputType';

export const OpenAiSessionConfigOutputType: core.serialization.Schema<
  OpenAiSessionConfigOutputType.Raw,
  ElevenLabs.OpenAiSessionConfigOutputType
> = openAiSessionConfigOutputType;

export declare namespace OpenAiSessionConfigOutputType {
  export type Raw = 'realtime';
}
