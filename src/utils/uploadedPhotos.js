// Automatically loads ALL actual uploaded photographs from the project photo folder
const uploadedModules = import.meta.glob(
  ['/*.jpg', '/*.jpeg', '/*.png', '/*.webp', '/*.JPG', '/*.JPEG', '/*.PNG', '/*.WEBP'],
  { eager: true, import: 'default' }
);

export function getUploadedPhotos() {
  const seen = new Set();
  const list = [];
  Object.entries(uploadedModules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .forEach(([filePath, url]) => {
      if (!url || seen.has(filePath)) return;
      seen.add(filePath);
      const filename = filePath.split('/').pop() || 'Memory';
      list.push({
        id: filename,
        url,
        alt: `Shivaram and Kajal — ${filename.replace(/\.[^.]+$/, '')}`,
        caption: '',
        description: '',
      });
    });
  return list;
}

export const GALLERY_COLLECTIONS = [
  { id: 'couple-portraits', name: 'Couple portraits', slice: [0, 6] },
  { id: 'family-memories', name: 'Family memories', slice: [5, 11] },
  { id: 'candid-moments', name: 'Candid moments', slice: [1, 7] },
  { id: 'wedding-celebrations', name: 'Wedding celebrations', slice: [0, 11] },
];
