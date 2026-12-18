import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyIntroItem } from '../../api/types/ResellerWelcomeCopyIntroItem';
import type { ResellerWelcomeCopyIntroItem } from './ResellerWelcomeCopyIntroItem';

export const ResellerWelcomeCopyIntro: core.serialization.Schema<
  ResellerWelcomeCopyIntro.Raw,
  ElevenLabs.ResellerWelcomeCopyIntro
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyIntroItem));

export declare namespace ResellerWelcomeCopyIntro {
  export type Raw = ResellerWelcomeCopyIntroItem.Raw[];
}
