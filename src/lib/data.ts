import { requestWithMetadata } from '@tinacms/astro/data';
import client from '../../tina/__generated__/client';

export const getPage = (slug: string) =>
  requestWithMetadata(client.queries.page({ relativePath: `${slug}.md` }), { priority: 'primary' });
export const getProjet = (slug: string) =>
  requestWithMetadata(client.queries.projet({ relativePath: `${slug}.md` }), { priority: 'primary' });
export const getBlog = (slug: string) =>
  requestWithMetadata(client.queries.blog({ relativePath: `${slug}.md` }), { priority: 'primary' });

export async function listPages() {
  const r = await client.queries.pageConnection();
  return (r.data.pageConnection.edges ?? []).flatMap((e) => (e?.node ? [e.node] : []));
}
export async function listProjets() {
  const r = await client.queries.projetConnection();
  return (r.data.projetConnection.edges ?? [])
    .flatMap((e) => (e?.node ? [e.node] : []))
    .sort((a, b) => (a.ordre ?? 99) - (b.ordre ?? 99));
}
export async function listBlogs() {
  const r = await client.queries.blogConnection();
  return (r.data.blogConnection.edges ?? [])
    .flatMap((e) => (e?.node ? [e.node] : []))
    .sort((a, b) => new Date(b.date ?? 0).valueOf() - new Date(a.date ?? 0).valueOf());
}
export type CmsPage = Awaited<ReturnType<typeof getPage>>['data']['page'];
export type CmsProjet = Awaited<ReturnType<typeof getProjet>>['data']['projet'];
export type CmsBlog = Awaited<ReturnType<typeof getBlog>>['data']['blog'];
export const dateFr = (d?: string | null) =>
  d ? new Date(d).toLocaleDateString('fr-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : '';
