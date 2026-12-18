import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleHorizontalPlacementModelAlign } from '../../api/types/CaptionStyleHorizontalPlacementModelAlign';

export const CaptionStyleHorizontalPlacementModelAlign: core.serialization.Schema<
  CaptionStyleHorizontalPlacementModelAlign.Raw,
  ElevenLabs.CaptionStyleHorizontalPlacementModelAlign
> = captionStyleHorizontalPlacementModelAlign;

export declare namespace CaptionStyleHorizontalPlacementModelAlign {
  export type Raw = 'left' | 'center' | 'right';
}
