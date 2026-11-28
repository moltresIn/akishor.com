import { getCollection } from 'astro:content';

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export const getWork = async () =>
  (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);

export const getPublishedWork = async () => (await getWork()).filter(visible);

export const getPosts = async () =>
  (await getCollection('writing')).sort(
    (a, b) => (b.data.date?.getTime() ?? Infinity) - (a.data.date?.getTime() ?? Infinity),
  );

export const getPublishedPosts = async () => (await getPosts()).filter(visible);

export const formatDate = (d?: Date) =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'soon';

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
