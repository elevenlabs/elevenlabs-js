import * as core from '../../core';
import { RenderType, renderType } from './RenderType';

export interface BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost {
  renderType: RenderType;
  /** Whether to normalize the volume of the rendered audio. */
  normalizeVolume?: boolean;
}
/**
 * zurg schema for the BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost: core.serialization.Schema<
  any,
  BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost
> = core.serialization.object({
  renderType: core.serialization.property(
    'render_type',
    core.serialization.lazy(() => renderType),
  ),
  normalizeVolume: core.serialization.property(
    'normalize_volume',
    core.serialization.boolean().optional(),
  ),
});
export const audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostResponse =
  bodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost;
export const audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostRequest =
  bodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost;
