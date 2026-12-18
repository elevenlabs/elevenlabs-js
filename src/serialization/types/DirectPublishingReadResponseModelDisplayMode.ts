import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { directPublishingReadResponseModelDisplayMode } from '../../api/types/DirectPublishingReadResponseModelDisplayMode';

export const DirectPublishingReadResponseModelDisplayMode: core.serialization.Schema<
  DirectPublishingReadResponseModelDisplayMode.Raw,
  ElevenLabs.DirectPublishingReadResponseModelDisplayMode
> = directPublishingReadResponseModelDisplayMode;

export declare namespace DirectPublishingReadResponseModelDisplayMode {
  export type Raw = 'text' | 'audio-only' | 'text-with-audio';
}
