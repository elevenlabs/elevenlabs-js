import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini25FlashImageRequestModelId } from '../../api/types/Gemini25FlashImageRequestModelId';

export const Gemini25FlashImageRequestModelId: core.serialization.Schema<
  Gemini25FlashImageRequestModelId.Raw,
  ElevenLabs.Gemini25FlashImageRequestModelId
> = gemini25FlashImageRequestModelId;

export declare namespace Gemini25FlashImageRequestModelId {
  export type Raw = 'gemini-2.5-flash-image';
}
