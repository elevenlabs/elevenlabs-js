import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  imageAnalysisResultRequest,
  imageAnalysisResultResponse,
} from '../../api/types/ImageAnalysisResult';
import type { ImageSubject } from './ImageSubject';

export const ImageAnalysisResult: core.serialization.Schema<
  ImageAnalysisResult.Raw,
  ElevenLabs.ImageAnalysisResult
> = imageAnalysisResultResponse;

export declare namespace ImageAnalysisResult {
  export interface Raw {
    title: string;
    description: string;
    content_type?: string | null;
    mood_and_style?: string | null;
    composition_notes?: string | null;
    visible_text?: string | null;
    subjects?: ImageSubject.Raw[] | null;
  }
}
