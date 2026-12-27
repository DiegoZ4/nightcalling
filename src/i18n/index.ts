import { es, type TextKey } from './es';

export function t(key: TextKey): string {
  return es[key];
}
