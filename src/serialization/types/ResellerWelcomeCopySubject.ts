import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { resellerWelcomeCopySubjectItem } from '../../api/types/ResellerWelcomeCopySubjectItem';
import type { ResellerWelcomeCopySubjectItem } from './ResellerWelcomeCopySubjectItem';

export const ResellerWelcomeCopySubject: core.serialization.Schema<
  ResellerWelcomeCopySubject.Raw,
  ElevenLabs.ResellerWelcomeCopySubject
> = core.serialization.list(core.serialization.lazy(() => resellerWelcomeCopySubjectItem));

export declare namespace ResellerWelcomeCopySubject {
  export type Raw = ResellerWelcomeCopySubjectItem.Raw[];
}
