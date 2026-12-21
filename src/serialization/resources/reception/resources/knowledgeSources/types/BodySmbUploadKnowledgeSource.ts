import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodySmbUploadKnowledgeSourceRequest,
  bodySmbUploadKnowledgeSourceResponse,
} from '../../../../../../api/resources/reception/resources/knowledgeSources/types/BodySmbUploadKnowledgeSource';

export const BodySmbUploadKnowledgeSource: core.serialization.Schema<
  BodySmbUploadKnowledgeSource.Raw,
  ElevenLabs.reception.knowledgeSources.BodySmbUploadKnowledgeSource
> = bodySmbUploadKnowledgeSourceResponse as unknown as core.serialization.Schema<
  BodySmbUploadKnowledgeSource.Raw,
  ElevenLabs.reception.knowledgeSources.BodySmbUploadKnowledgeSource
>;

export declare namespace BodySmbUploadKnowledgeSource {
  export interface Raw {
    file: core.file.Uploadable;
  }
}
