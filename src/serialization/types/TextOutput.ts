import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textOutputItem } from '../../api/types/TextOutputItem';
import type { TextOutputItem } from './TextOutputItem';

export const TextOutput: core.serialization.Schema<TextOutput.Raw, ElevenLabs.TextOutput> =
  core.serialization.list(core.serialization.lazy(() => textOutputItem));

export declare namespace TextOutput {
  export type Raw = TextOutputItem.Raw[];
}
