import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { chapterContentBlockResponseModelNodesItem } from '../../api/types/ChapterContentBlockResponseModelNodesItem';
import type { ChapterContentBlockResponseModelNodesItem } from './ChapterContentBlockResponseModelNodesItem';

export const ChapterContentBlockResponseModelNodes: core.serialization.Schema<
  ChapterContentBlockResponseModelNodes.Raw,
  ElevenLabs.ChapterContentBlockResponseModelNodes
> = core.serialization.list(
  core.serialization.lazy(() => chapterContentBlockResponseModelNodesItem),
);

export declare namespace ChapterContentBlockResponseModelNodes {
  export type Raw = ChapterContentBlockResponseModelNodesItem.Raw[];
}
