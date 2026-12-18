import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  podcastProjectResponseModelRequest,
  podcastProjectResponseModelResponse,
} from '../../api/types/PodcastProjectResponseModel';
import type { ProjectResponse } from './ProjectResponse';

export const PodcastProjectResponseModel: core.serialization.Schema<
  PodcastProjectResponseModel.Raw,
  ElevenLabs.PodcastProjectResponseModel
> = podcastProjectResponseModelResponse;

export declare namespace PodcastProjectResponseModel {
  export interface Raw {
    project: ProjectResponse.Raw;
  }
}
