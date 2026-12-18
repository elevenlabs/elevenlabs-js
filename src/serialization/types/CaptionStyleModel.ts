import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  captionStyleModelRequest,
  captionStyleModelResponse,
} from '../../api/types/CaptionStyleModel';
import type { CaptionStyleCharacterAnimationModel } from './CaptionStyleCharacterAnimationModel';
import type { CaptionStyleHorizontalPlacementModel } from './CaptionStyleHorizontalPlacementModel';
import type { CaptionStyleModelTextAlign } from './CaptionStyleModelTextAlign';
import type { CaptionStyleModelTextBlendMode } from './CaptionStyleModelTextBlendMode';
import type { CaptionStyleModelTextStyle } from './CaptionStyleModelTextStyle';
import type { CaptionStyleModelTextTransform } from './CaptionStyleModelTextTransform';
import type { CaptionStyleModelTextWeight } from './CaptionStyleModelTextWeight';
import type { CaptionStyleSectionAnimationModel } from './CaptionStyleSectionAnimationModel';
import type { CaptionStyleTemplateModel } from './CaptionStyleTemplateModel';
import type { CaptionStyleVerticalPlacementModel } from './CaptionStyleVerticalPlacementModel';
import type { CaptionStyleWordAnimationModel } from './CaptionStyleWordAnimationModel';
import type { StudioTextStyleOutlineModel } from './StudioTextStyleOutlineModel';
import type { StudioTextStyleShadowModel } from './StudioTextStyleShadowModel';

export const CaptionStyleModel: core.serialization.Schema<
  CaptionStyleModel.Raw,
  ElevenLabs.CaptionStyleModel
> = captionStyleModelResponse;

export declare namespace CaptionStyleModel {
  export interface Raw {
    template?: CaptionStyleTemplateModel.Raw | null;
    text_font?: string | null;
    text_scale?: number | null;
    text_color?: string | null;
    text_align?: CaptionStyleModelTextAlign.Raw | null;
    text_style?: CaptionStyleModelTextStyle.Raw | null;
    text_weight?: CaptionStyleModelTextWeight.Raw | null;
    text_transform?: CaptionStyleModelTextTransform.Raw | null;
    text_blend_mode?: CaptionStyleModelTextBlendMode.Raw | null;
    text_shadow?: StudioTextStyleShadowModel.Raw | null;
    text_outline?: StudioTextStyleOutlineModel.Raw | null;
    background_enabled?: boolean | null;
    background_color?: string | null;
    background_opacity?: number | null;
    background_blur?: number | null;
    background_border_radius?: number | null;
    word_highlights_enabled?: boolean | null;
    word_highlights_color?: string | null;
    word_highlights_background_color?: string | null;
    word_highlights_opacity?: number | null;
    word_highlights_border_radius?: number | null;
    word_highlights_blur?: number | null;
    section_animation?: CaptionStyleSectionAnimationModel.Raw | null;
    word_animation?: CaptionStyleWordAnimationModel.Raw | null;
    character_animation?: CaptionStyleCharacterAnimationModel.Raw | null;
    cursor_enabled?: boolean | null;
    width_pct?: number | null;
    horizontal_placement?: CaptionStyleHorizontalPlacementModel.Raw | null;
    vertical_placement?: CaptionStyleVerticalPlacementModel.Raw | null;
    auto_break_enabled?: boolean | null;
    max_lines_per_section?: number | null;
    max_words_per_line?: number | null;
  }
}
