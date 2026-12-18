import * as core from '../../core';
import { CaptionStyleTemplateModel, captionStyleTemplateModel } from './CaptionStyleTemplateModel';
import {
  CaptionStyleModelTextAlign,
  captionStyleModelTextAlign,
} from './CaptionStyleModelTextAlign';
import {
  CaptionStyleModelTextStyle,
  captionStyleModelTextStyle,
} from './CaptionStyleModelTextStyle';
import {
  CaptionStyleModelTextWeight,
  captionStyleModelTextWeight,
} from './CaptionStyleModelTextWeight';
import {
  CaptionStyleModelTextTransform,
  captionStyleModelTextTransform,
} from './CaptionStyleModelTextTransform';
import {
  CaptionStyleModelTextBlendMode,
  captionStyleModelTextBlendMode,
} from './CaptionStyleModelTextBlendMode';
import {
  StudioTextStyleShadowModel,
  studioTextStyleShadowModel,
} from './StudioTextStyleShadowModel';
import {
  StudioTextStyleOutlineModel,
  studioTextStyleOutlineModel,
} from './StudioTextStyleOutlineModel';
import {
  CaptionStyleSectionAnimationModel,
  captionStyleSectionAnimationModel,
} from './CaptionStyleSectionAnimationModel';
import {
  CaptionStyleWordAnimationModel,
  captionStyleWordAnimationModel,
} from './CaptionStyleWordAnimationModel';
import {
  CaptionStyleCharacterAnimationModel,
  captionStyleCharacterAnimationModel,
} from './CaptionStyleCharacterAnimationModel';
import {
  CaptionStyleHorizontalPlacementModel,
  captionStyleHorizontalPlacementModel,
} from './CaptionStyleHorizontalPlacementModel';
import {
  CaptionStyleVerticalPlacementModel,
  captionStyleVerticalPlacementModel,
} from './CaptionStyleVerticalPlacementModel';

export interface CaptionStyleModel {
  template?: CaptionStyleTemplateModel;
  textFont?: string;
  textScale?: number;
  textColor?: string;
  textAlign?: CaptionStyleModelTextAlign;
  textStyle?: CaptionStyleModelTextStyle;
  textWeight?: CaptionStyleModelTextWeight;
  textTransform?: CaptionStyleModelTextTransform;
  textBlendMode?: CaptionStyleModelTextBlendMode;
  textShadow?: StudioTextStyleShadowModel;
  textOutline?: StudioTextStyleOutlineModel;
  backgroundEnabled?: boolean;
  backgroundColor?: string;
  backgroundOpacity?: number;
  backgroundBlur?: number;
  backgroundBorderRadius?: number;
  wordHighlightsEnabled?: boolean;
  wordHighlightsColor?: string;
  wordHighlightsBackgroundColor?: string;
  wordHighlightsOpacity?: number;
  wordHighlightsBorderRadius?: number;
  wordHighlightsBlur?: number;
  sectionAnimation?: CaptionStyleSectionAnimationModel;
  wordAnimation?: CaptionStyleWordAnimationModel;
  characterAnimation?: CaptionStyleCharacterAnimationModel;
  cursorEnabled?: boolean;
  widthPct?: number;
  horizontalPlacement?: CaptionStyleHorizontalPlacementModel;
  verticalPlacement?: CaptionStyleVerticalPlacementModel;
  autoBreakEnabled?: boolean;
  maxLinesPerSection?: number;
  maxWordsPerLine?: number;
}
/**
 * zurg schema for the CaptionStyleModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const captionStyleModel: core.serialization.Schema<any, CaptionStyleModel> =
  core.serialization.object({
    template: core.serialization.lazy(() => captionStyleTemplateModel).optional(),
    textFont: core.serialization.property('text_font', core.serialization.string().optional()),
    textScale: core.serialization.property('text_scale', core.serialization.number().optional()),
    textColor: core.serialization.property('text_color', core.serialization.string().optional()),
    textAlign: core.serialization.property(
      'text_align',
      core.serialization.lazy(() => captionStyleModelTextAlign).optional(),
    ),
    textStyle: core.serialization.property(
      'text_style',
      core.serialization.lazy(() => captionStyleModelTextStyle).optional(),
    ),
    textWeight: core.serialization.property(
      'text_weight',
      core.serialization.lazy(() => captionStyleModelTextWeight).optional(),
    ),
    textTransform: core.serialization.property(
      'text_transform',
      core.serialization.lazy(() => captionStyleModelTextTransform).optional(),
    ),
    textBlendMode: core.serialization.property(
      'text_blend_mode',
      core.serialization.lazy(() => captionStyleModelTextBlendMode).optional(),
    ),
    textShadow: core.serialization.property(
      'text_shadow',
      core.serialization.lazy(() => studioTextStyleShadowModel).optional(),
    ),
    textOutline: core.serialization.property(
      'text_outline',
      core.serialization.lazy(() => studioTextStyleOutlineModel).optional(),
    ),
    backgroundEnabled: core.serialization.property(
      'background_enabled',
      core.serialization.boolean().optional(),
    ),
    backgroundColor: core.serialization.property(
      'background_color',
      core.serialization.string().optional(),
    ),
    backgroundOpacity: core.serialization.property(
      'background_opacity',
      core.serialization.number().optional(),
    ),
    backgroundBlur: core.serialization.property(
      'background_blur',
      core.serialization.number().optional(),
    ),
    backgroundBorderRadius: core.serialization.property(
      'background_border_radius',
      core.serialization.number().optional(),
    ),
    wordHighlightsEnabled: core.serialization.property(
      'word_highlights_enabled',
      core.serialization.boolean().optional(),
    ),
    wordHighlightsColor: core.serialization.property(
      'word_highlights_color',
      core.serialization.string().optional(),
    ),
    wordHighlightsBackgroundColor: core.serialization.property(
      'word_highlights_background_color',
      core.serialization.string().optional(),
    ),
    wordHighlightsOpacity: core.serialization.property(
      'word_highlights_opacity',
      core.serialization.number().optional(),
    ),
    wordHighlightsBorderRadius: core.serialization.property(
      'word_highlights_border_radius',
      core.serialization.number().optional(),
    ),
    wordHighlightsBlur: core.serialization.property(
      'word_highlights_blur',
      core.serialization.number().optional(),
    ),
    sectionAnimation: core.serialization.property(
      'section_animation',
      core.serialization.lazy(() => captionStyleSectionAnimationModel).optional(),
    ),
    wordAnimation: core.serialization.property(
      'word_animation',
      core.serialization.lazy(() => captionStyleWordAnimationModel).optional(),
    ),
    characterAnimation: core.serialization.property(
      'character_animation',
      core.serialization.lazy(() => captionStyleCharacterAnimationModel).optional(),
    ),
    cursorEnabled: core.serialization.property(
      'cursor_enabled',
      core.serialization.boolean().optional(),
    ),
    widthPct: core.serialization.property('width_pct', core.serialization.number().optional()),
    horizontalPlacement: core.serialization.property(
      'horizontal_placement',
      core.serialization.lazy(() => captionStyleHorizontalPlacementModel).optional(),
    ),
    verticalPlacement: core.serialization.property(
      'vertical_placement',
      core.serialization.lazy(() => captionStyleVerticalPlacementModel).optional(),
    ),
    autoBreakEnabled: core.serialization.property(
      'auto_break_enabled',
      core.serialization.boolean().optional(),
    ),
    maxLinesPerSection: core.serialization.property(
      'max_lines_per_section',
      core.serialization.number().optional(),
    ),
    maxWordsPerLine: core.serialization.property(
      'max_words_per_line',
      core.serialization.number().optional(),
    ),
  });
export const captionStyleModelResponse = captionStyleModel;
export const captionStyleModelRequest = captionStyleModel;
