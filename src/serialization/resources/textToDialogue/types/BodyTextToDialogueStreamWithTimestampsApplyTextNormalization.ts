import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyTextToDialogueStreamWithTimestampsApplyTextNormalization } from '../../../../api/resources/textToDialogue/types/BodyTextToDialogueStreamWithTimestampsApplyTextNormalization';

export const BodyTextToDialogueStreamWithTimestampsApplyTextNormalization: core.serialization.Schema<
  BodyTextToDialogueStreamWithTimestampsApplyTextNormalization.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueStreamWithTimestampsApplyTextNormalization
> = bodyTextToDialogueStreamWithTimestampsApplyTextNormalization;

export declare namespace BodyTextToDialogueStreamWithTimestampsApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
