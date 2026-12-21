import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { directPublishingReadResponseModelTargetAudience } from '../../api/types/DirectPublishingReadResponseModelTargetAudience';

export const DirectPublishingReadResponseModelTargetAudience: core.serialization.Schema<
  DirectPublishingReadResponseModelTargetAudience.Raw,
  ElevenLabs.DirectPublishingReadResponseModelTargetAudience
> = directPublishingReadResponseModelTargetAudience;

export declare namespace DirectPublishingReadResponseModelTargetAudience {
  export type Raw = 'children' | 'young adult' | 'adult' | 'all ages';
}
