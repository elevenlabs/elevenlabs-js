import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini31FlashLiteImageRequestModelId } from '../../api/types/Gemini31FlashLiteImageRequestModelId';

export const Gemini31FlashLiteImageRequestModelId: core.serialization.Schema<
  Gemini31FlashLiteImageRequestModelId.Raw,
  ElevenLabs.Gemini31FlashLiteImageRequestModelId
> = gemini31FlashLiteImageRequestModelId;

export declare namespace Gemini31FlashLiteImageRequestModelId {
  export type Raw = 'gemini-3.1-flash-lite-image';
}
