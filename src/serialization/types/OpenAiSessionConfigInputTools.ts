import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAiSessionConfigInputToolsItem } from '../../api/types/OpenAiSessionConfigInputToolsItem';
import type { OpenAiSessionConfigInputToolsItem } from './OpenAiSessionConfigInputToolsItem';

export const OpenAiSessionConfigInputTools: core.serialization.Schema<
  OpenAiSessionConfigInputTools.Raw,
  ElevenLabs.OpenAiSessionConfigInputTools
> = core.serialization.list(core.serialization.lazy(() => openAiSessionConfigInputToolsItem));

export declare namespace OpenAiSessionConfigInputTools {
  export type Raw = OpenAiSessionConfigInputToolsItem.Raw[];
}
