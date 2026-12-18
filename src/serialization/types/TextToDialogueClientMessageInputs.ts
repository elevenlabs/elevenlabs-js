import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textToDialogueClientMessageInputsItem } from '../../api/types/TextToDialogueClientMessageInputsItem';
import type { TextToDialogueClientMessageInputsItem } from './TextToDialogueClientMessageInputsItem';

export const TextToDialogueClientMessageInputs: core.serialization.Schema<
  TextToDialogueClientMessageInputs.Raw,
  ElevenLabs.TextToDialogueClientMessageInputs
> = core.serialization.list(core.serialization.lazy(() => textToDialogueClientMessageInputsItem));

export declare namespace TextToDialogueClientMessageInputs {
  export type Raw = TextToDialogueClientMessageInputsItem.Raw[];
}
