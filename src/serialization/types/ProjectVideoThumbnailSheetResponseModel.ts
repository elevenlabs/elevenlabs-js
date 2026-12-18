import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectVideoThumbnailSheetResponseModelRequest,
  projectVideoThumbnailSheetResponseModelResponse,
} from '../../api/types/ProjectVideoThumbnailSheetResponseModel';

export const ProjectVideoThumbnailSheetResponseModel: core.serialization.Schema<
  ProjectVideoThumbnailSheetResponseModel.Raw,
  ElevenLabs.ProjectVideoThumbnailSheetResponseModel
> = projectVideoThumbnailSheetResponseModelResponse;

export declare namespace ProjectVideoThumbnailSheetResponseModel {
  export interface Raw {
    start_thumbnail_index: number;
    thumbnail_count: number;
    signed_cloud_url: string;
  }
}
