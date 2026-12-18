import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { directPublishingReadResponseModelGenreItem } from '../../api/types/DirectPublishingReadResponseModelGenreItem';
import type { DirectPublishingReadResponseModelGenreItem } from './DirectPublishingReadResponseModelGenreItem';

export const DirectPublishingReadResponseModelGenre: core.serialization.Schema<
  DirectPublishingReadResponseModelGenre.Raw,
  ElevenLabs.DirectPublishingReadResponseModelGenre
> = core.serialization.list(
  core.serialization.lazy(() => directPublishingReadResponseModelGenreItem),
);

export declare namespace DirectPublishingReadResponseModelGenre {
  export type Raw = DirectPublishingReadResponseModelGenreItem.Raw[];
}
