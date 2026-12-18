import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectExtendedResponseAssetsItemRequest,
  projectExtendedResponseAssetsItemResponse,
} from '../../api/types/ProjectExtendedResponseAssetsItem';
import type { ProjectExternalAudioResponseModel as _ProjectExternalAudioResponseModel } from './ProjectExternalAudioResponseModel';
import type { ProjectImageResponseModel as _ProjectImageResponseModel } from './ProjectImageResponseModel';
import type { ProjectVideoResponseModel as _ProjectVideoResponseModel } from './ProjectVideoResponseModel';

export const ProjectExtendedResponseAssetsItem: core.serialization.Schema<
  ProjectExtendedResponseAssetsItem.Raw,
  ElevenLabs.ProjectExtendedResponseAssetsItem
> = projectExtendedResponseAssetsItemResponse;

export declare namespace ProjectExtendedResponseAssetsItem {
  export type Raw =
    | ProjectExtendedResponseAssetsItem.Video
    | ProjectExtendedResponseAssetsItem.Audio
    | ProjectExtendedResponseAssetsItem.Image;

  export interface Video extends _ProjectVideoResponseModel.Raw {
    type: 'video';
  }
  export interface Audio extends _ProjectExternalAudioResponseModel.Raw {
    type: 'audio';
  }
  export interface Image extends _ProjectImageResponseModel.Raw {
    type: 'image';
  }
}
