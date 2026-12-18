import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveTranslateStreamMessage } from '../../../v1TranslationRealtime/types/ReceiveTranslateStreamMessage';

export const TranslationSocketResponse: core.serialization.Schema<
  TranslationSocketResponse.Raw,
  ElevenLabs.translation.ReceiveTranslateStreamMessage
> = core.serialization.undiscriminatedUnion([ReceiveTranslateStreamMessage]);

export declare namespace TranslationSocketResponse {
  export type Raw = ReceiveTranslateStreamMessage.Raw;
}
