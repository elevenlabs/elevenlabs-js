import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { captionStyleVerticalPlacementModelAlign } from '../../api/types/CaptionStyleVerticalPlacementModelAlign';

export const CaptionStyleVerticalPlacementModelAlign: core.serialization.Schema<
  CaptionStyleVerticalPlacementModelAlign.Raw,
  ElevenLabs.CaptionStyleVerticalPlacementModelAlign
> = captionStyleVerticalPlacementModelAlign;

export declare namespace CaptionStyleVerticalPlacementModelAlign {
  export type Raw = 'top' | 'center' | 'bottom';
}
