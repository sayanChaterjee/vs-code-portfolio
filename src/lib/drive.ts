export interface DriveLinks {
  preview: string;
  view: string;
  download: string;
}

const FILE_ID = /\/d\/([\w-]{10,})|[?&]id=([\w-]{10,})/;

export function driveLinks(url: string): DriveLinks | null {
  const match = url.trim().match(FILE_ID);
  const id = match?.[1] ?? match?.[2];
  if (!id) return null;
  return {
    preview: `https://drive.google.com/file/d/${id}/preview`,
    view: `https://drive.google.com/file/d/${id}/view`,
    download: `https://drive.google.com/uc?export=download&id=${id}`,
  };
}
