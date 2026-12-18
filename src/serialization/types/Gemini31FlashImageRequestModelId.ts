import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini31FlashImageRequestModelId } from '../../api/types/Gemini31FlashImageRequestModelId';

export const Gemini31FlashImageRequestModelId: core.serialization.Schema<
  Gemini31FlashImageRequestModelId.Raw,
  ElevenLabs.Gemini31FlashImageRequestModelId
> = gemini31FlashImageRequestModelId;

export declare namespace Gemini31FlashImageRequestModelId {
  export type Raw = 'gemini-3.1-flash-image';
}
