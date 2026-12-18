import { AllowlistItem } from './AllowlistItem';

/**
 * List of allowed hostnames for clickable markdown links. Use { hostname: '*' } to allow any domain. Empty means no links are allowed.
 */
export type Allowlist = AllowlistItem[];
