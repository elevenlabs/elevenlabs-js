import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { imageSubjectRequest, imageSubjectResponse } from '../../api/types/ImageSubject';

export const ImageSubject: core.serialization.Schema<ImageSubject.Raw, ElevenLabs.ImageSubject> =
  imageSubjectResponse;

export declare namespace ImageSubject {
  export interface Raw {
    name: string;
    description: string;
  }
}
