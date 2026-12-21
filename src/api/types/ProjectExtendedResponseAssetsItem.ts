import * as core from '../../core';
import {
  ProjectVideoResponseModel as _ProjectVideoResponseModel,
  projectVideoResponseModel,
} from './ProjectVideoResponseModel';
import {
  ProjectExternalAudioResponseModel as _ProjectExternalAudioResponseModel,
  projectExternalAudioResponseModel,
} from './ProjectExternalAudioResponseModel';
import {
  ProjectImageResponseModel as _ProjectImageResponseModel,
  projectImageResponseModel,
} from './ProjectImageResponseModel';

export type ProjectExtendedResponseAssetsItem =
  | ProjectExtendedResponseAssetsItem.Video
  | ProjectExtendedResponseAssetsItem.Audio
  | ProjectExtendedResponseAssetsItem.Image;

export namespace ProjectExtendedResponseAssetsItem {
  export interface Video extends _ProjectVideoResponseModel {
    type: 'video';
  }
  export interface Audio extends _ProjectExternalAudioResponseModel {
    type: 'audio';
  }
  export interface Image extends _ProjectImageResponseModel {
    type: 'image';
  }
  export type Request =
    | ProjectExtendedResponseAssetsItem.Video
    | ProjectExtendedResponseAssetsItem.Audio
    | ProjectExtendedResponseAssetsItem.Image;
}

export const projectExtendedResponseAssetsItem: core.serialization.Schema<
  any,
  ProjectExtendedResponseAssetsItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  video: core.serialization.lazyObject(
    () => projectVideoResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  audio: core.serialization.lazyObject(
    () => projectExternalAudioResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  image: core.serialization.lazyObject(
    () => projectImageResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const projectExtendedResponseAssetsItemResponse = projectExtendedResponseAssetsItem;
export const projectExtendedResponseAssetsItemRequest = projectExtendedResponseAssetsItem;
