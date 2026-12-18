import * as core from '../../core';
import {
  SampleConfigDbModelParentType,
  sampleConfigDbModelParentType,
} from './SampleConfigDbModelParentType';

export interface SampleConfigDbModel {
  isSample?: boolean;
  parentId?: string;
  parentType?: SampleConfigDbModelParentType;
  chapterIds?: string[];
}
/**
 * zurg schema for the SampleConfigDbModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sampleConfigDbModel: core.serialization.Schema<any, SampleConfigDbModel> =
  core.serialization.object({
    isSample: core.serialization.property('is_sample', core.serialization.boolean().optional()),
    parentId: core.serialization.property('parent_id', core.serialization.string().optional()),
    parentType: core.serialization.property(
      'parent_type',
      core.serialization.lazy(() => sampleConfigDbModelParentType).optional(),
    ),
    chapterIds: core.serialization.property(
      'chapter_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
  });
export const sampleConfigDbModelResponse = sampleConfigDbModel;
export const sampleConfigDbModelRequest = sampleConfigDbModel;
