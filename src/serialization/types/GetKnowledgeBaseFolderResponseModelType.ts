import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getKnowledgeBaseFolderResponseModelType } from '../../api/types/GetKnowledgeBaseFolderResponseModelType';

export const GetKnowledgeBaseFolderResponseModelType: core.serialization.Schema<
  GetKnowledgeBaseFolderResponseModelType.Raw,
  ElevenLabs.GetKnowledgeBaseFolderResponseModelType
> = getKnowledgeBaseFolderResponseModelType;

export declare namespace GetKnowledgeBaseFolderResponseModelType {
  export type Raw = 'folder';
}
