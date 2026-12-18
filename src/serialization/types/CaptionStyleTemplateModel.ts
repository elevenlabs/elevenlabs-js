import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  captionStyleTemplateModelRequest,
  captionStyleTemplateModelResponse,
} from '../../api/types/CaptionStyleTemplateModel';

export const CaptionStyleTemplateModel: core.serialization.Schema<
  CaptionStyleTemplateModel.Raw,
  ElevenLabs.CaptionStyleTemplateModel
> = captionStyleTemplateModelResponse;

export declare namespace CaptionStyleTemplateModel {
  export interface Raw {
    key: string;
    label: string;
    requires_high_fps?: boolean | null;
  }
}
