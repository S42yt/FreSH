import { error } from '@sveltejs/kit';
import { allRoutes, pageAt } from '#lib/server/pages.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => allRoutes().map((route) => ({ path: route.slice(1) }));

export const load: PageServerLoad = ({ params }) => {
  const page = pageAt('/' + params.path);
  if (!page) {
    error(404, 'No such page');
  }
  return page;
};
