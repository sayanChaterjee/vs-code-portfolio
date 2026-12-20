import type { LightboxItem } from '@/components/ui/Lightbox';
import type { Project } from '@/content/projects';

export function lightboxItems(project: Project): LightboxItem[] {
  const { video, gallery = [] } = project.media;
  return [
    ...(video ? [{ kind: 'video' as const, ...video, title: `${project.name} demo` }] : []),
    ...gallery.map((image) => ({ kind: 'image' as const, ...image })),
  ];
}
