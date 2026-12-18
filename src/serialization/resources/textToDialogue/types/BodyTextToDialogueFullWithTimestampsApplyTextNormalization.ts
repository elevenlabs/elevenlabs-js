import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { bodyTextToDialogueFullWithTimestampsApplyTextNormalization } from '../../../../api/resources/textToDialogue/types/BodyTextToDialogueFullWithTimestampsApplyTextNormalization';

export const BodyTextToDialogueFullWithTimestampsApplyTextNormalization: core.serialization.Schema<
  BodyTextToDialogueFullWithTimestampsApplyTextNormalization.Raw,
  ElevenLabs.textToDialogue.BodyTextToDialogueFullWithTimestampsApplyTextNormalization
> = bodyTextToDialogueFullWithTimestampsApplyTextNormalization;

export declare namespace BodyTextToDialogueFullWithTimestampsApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off';
}
