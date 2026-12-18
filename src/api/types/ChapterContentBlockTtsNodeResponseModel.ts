import * as core from '../../core';

export interface ChapterContentBlockTtsNodeResponseModel {
  projectVoiceRefId: string;
  text: string;
  voiceId?: string;
}
/**
 * zurg schema for the ChapterContentBlockTtsNodeResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterContentBlockTtsNodeResponseModel: core.serialization.Schema<
  any,
  ChapterContentBlockTtsNodeResponseModel
> = core.serialization.object({
  projectVoiceRefId: core.serialization.property(
    'project_voice_ref_id',
    core.serialization.string(),
  ),
  text: core.serialization.string(),
  voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
});
export const chapterContentBlockTtsNodeResponseModelResponse =
  chapterContentBlockTtsNodeResponseModel;
export const chapterContentBlockTtsNodeResponseModelRequest =
  chapterContentBlockTtsNodeResponseModel;
