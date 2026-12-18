import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { category } from '../../api/types/Category';

export const Category: core.serialization.Schema<Category.Raw, ElevenLabs.Category> = category;

export declare namespace Category {
  export type Raw = 'generated' | 'cloned' | 'premade' | 'professional' | 'famous' | 'high_quality';
}
