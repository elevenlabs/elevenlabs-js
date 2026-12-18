import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textToDialogueMultiClientMessageInputsItem } from '../../api/types/TextToDialogueMultiClientMessageInputsItem';
import type { TextToDialogueMultiClientMessageInputsItem } from './TextToDialogueMultiClientMessageInputsItem';

export const TextToDialogueMultiClientMessageInputs: core.serialization.Schema<
  TextToDialogueMultiClientMessageInputs.Raw,
  ElevenLabs.TextToDialogueMultiClientMessageInputs
> = core.serialization.list(
  core.serialization.lazy(() => textToDialogueMultiClientMessageInputsItem),
);

export declare namespace TextToDialogueMultiClientMessageInputs {
  export type Raw = TextToDialogueMultiClientMessageInputsItem.Raw[];
}
