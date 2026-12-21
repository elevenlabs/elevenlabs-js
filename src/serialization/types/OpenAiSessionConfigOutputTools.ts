import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAiSessionConfigOutputToolsItem } from '../../api/types/OpenAiSessionConfigOutputToolsItem';
import type { OpenAiSessionConfigOutputToolsItem } from './OpenAiSessionConfigOutputToolsItem';

export const OpenAiSessionConfigOutputTools: core.serialization.Schema<
  OpenAiSessionConfigOutputTools.Raw,
  ElevenLabs.OpenAiSessionConfigOutputTools
> = core.serialization.list(core.serialization.lazy(() => openAiSessionConfigOutputToolsItem));

export declare namespace OpenAiSessionConfigOutputTools {
  export type Raw = OpenAiSessionConfigOutputToolsItem.Raw[];
}
