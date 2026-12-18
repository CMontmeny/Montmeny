import type { IslandRegistry } from '@tinacms/astro/experimental';
import type { QueryResult } from '@tinacms/astro/data';
import PageBody from '../components/islands/PageBody.astro';
import ProjetBody from '../components/islands/ProjetBody.astro';
import BlogBody from '../components/islands/BlogBody.astro';
import { getBlog, getPage, getProjet, type CmsBlog, type CmsPage, type CmsProjet } from './data';

export const islands: IslandRegistry = {
  page: {
    fetch: (_request, params) => getPage(params.get('slug') ?? 'accueil'),
    component: PageBody,
    wrapper: { tag: 'div' },
    propsFromData: (data) => ({ data: (data as QueryResult<any>).data?.page as CmsPage | undefined }),
  },
  projet: {
    fetch: (_request, params) => getProjet(params.get('slug') ?? ''),
    component: ProjetBody,
    wrapper: { tag: 'div' },
    propsFromData: (data) => ({ data: (data as QueryResult<any>).data?.projet as CmsProjet | undefined }),
  },
  blog: {
    fetch: (_request, params) => getBlog(params.get('slug') ?? ''),
    component: BlogBody,
    wrapper: { tag: 'div' },
    propsFromData: (data) => ({ data: (data as QueryResult<any>).data?.blog as CmsBlog | undefined }),
  },
};
