import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingReleaseChannel } from '../../api/types/DubbingReleaseChannel';

export const DubbingReleaseChannel: core.serialization.Schema<
  DubbingReleaseChannel.Raw,
  ElevenLabs.DubbingReleaseChannel
> = dubbingReleaseChannel;

export declare namespace DubbingReleaseChannel {
  export type Raw = 'stable' | 'release' | 'experimental';
}
