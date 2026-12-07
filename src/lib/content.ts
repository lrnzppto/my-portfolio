import { getCollection } from 'astro:content';

export async function getServices() {
  const items = await getCollection('services');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function serviceLabels(): Promise<Record<string, string>> {
  const items = await getServices();
  return Object.fromEntries(items.map((s) => [s.id, s.data.title]));
}

export async function getPublishedProjects() {
  const items = await getCollection('projects', ({ data }) => !data.draft);
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getFaq() {
  const items = await getCollection('faq', ({ data }) => !data.draft);
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getTestimonials() {
  const items = await getCollection('testimonials', ({ data }) => data.permission && !data.draft);
  return items.sort((a, b) => a.data.order - b.data.order);
}

// Google Drive file id from a share link (/file/d/<id>/... or ?id=<id>).
function driveId(url: string): string | null {
  const m = url.match(/\/d\/([A-Za-z0-9_-]{10,})/) || url.match(/[?&]id=([A-Za-z0-9_-]{10,})/);
  return m ? m[1] : null;
}

export async function getVideos() {
  const items = await getCollection('videos', ({ data }) => !data.draft);
  return items
    .sort((a, b) => a.data.order - b.data.order)
    .map((v) => {
      const id = driveId(v.data.url);
      return {
        key: v.id,
        title: v.data.title,
        description: v.data.description,
        orientation: v.data.orientation,
        embedUrl: id ? 'https://drive.google.com/file/d/' + id + '/preview' : v.data.url,
        thumbnail: v.data.thumbnail ?? (id ? 'https://drive.google.com/thumbnail?id=' + id + '&sz=w720' : undefined),
      };
    });
}
