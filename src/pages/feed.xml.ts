import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

// Atom feed of releases, talks, papers and project updates: the same items as /activity/.

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const typeLabel: Record<string, string> = {
  paper: 'Paper',
  talk: 'Talk',
  keynote: 'Keynote',
  release: 'Release',
  project: 'Project',
};

export async function GET(context: APIContext) {
  const site = (context.site ?? new URL('https://jjodel.io')).toString().replace(/\/$/, '');
  const activities = await getCollection('activity', ({ data }) => !data.draft);
  const publications = await getCollection('publications');

  const items = [
    ...activities.map((a) => ({
      id: `${site}/activity/#${a.slug}`,
      type: a.data.type,
      title: a.data.title,
      venue: a.data.venue,
      date: a.data.date,
      url: a.data.url ?? `${site}/activity/`,
    })),
    ...publications.map((p) => ({
      id: `${site}/research/#${p.slug}`,
      type: 'paper',
      title: p.data.title,
      venue: `${p.data.venue}, ${p.data.year}`,
      date: p.data.date,
      url: p.data.doi ? `https://doi.org/${p.data.doi}` : p.data.fulltext ?? `${site}/research/`,
    })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());

  const updated = (items[0]?.date ?? new Date()).toISOString();

  const entries = items
    .map(
      (i) => `  <entry>
    <id>${escape(i.id)}</id>
    <title>${escape(`${typeLabel[i.type]}: ${i.title}`)}</title>
    <link href="${escape(i.url)}" />
    <updated>${i.date.toISOString()}</updated>
    <summary>${escape(i.venue)}</summary>
  </entry>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${site}/feed.xml</id>
  <title>Jjodel: releases and activity</title>
  <subtitle>Releases, talks, papers and project updates from the Jjodel team.</subtitle>
  <link href="${site}/feed.xml" rel="self" />
  <link href="${site}/activity/" />
  <updated>${updated}</updated>
  <author><name>SWEN group, Università degli Studi dell'Aquila</name></author>
${entries}
</feed>
`;

  return new Response(body, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
