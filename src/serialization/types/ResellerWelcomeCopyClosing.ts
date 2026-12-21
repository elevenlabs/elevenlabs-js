import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopyClosingItem } from '../../api/types/ResellerWelcomeCopyClosingItem';
import type { ResellerWelcomeCopyClosingItem } from './ResellerWelcomeCopyClosingItem';

export const ResellerWelcomeCopyClosing: core.serialization.Schema<
  ResellerWelcomeCopyClosing.Raw,
  ElevenLabs.ResellerWelcomeCopyClosing
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopyClosingItem));

export declare namespace ResellerWelcomeCopyClosing {
  export type Raw = ResellerWelcomeCopyClosingItem.Raw[];
}
