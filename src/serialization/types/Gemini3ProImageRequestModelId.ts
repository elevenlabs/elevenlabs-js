import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini3ProImageRequestModelId } from '../../api/types/Gemini3ProImageRequestModelId';

export const Gemini3ProImageRequestModelId: core.serialization.Schema<
  Gemini3ProImageRequestModelId.Raw,
  ElevenLabs.Gemini3ProImageRequestModelId
> = gemini3ProImageRequestModelId;

export declare namespace Gemini3ProImageRequestModelId {
  export type Raw = 'gemini-3-pro-image';
}
