import { navigation } from '#lib/server/pages.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = () => ({ navigation: navigation() });
