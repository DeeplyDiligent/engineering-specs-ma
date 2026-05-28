export const normalizeToFileList = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.filter((item): item is string => typeof item === 'string');
  if (typeof value === 'string' && value) return [value];
  return [];
};

export const createUploadId = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const randomValues = new Uint32Array(2);
    crypto.getRandomValues(randomValues);
    return `${randomValues[0].toString(16)}-${randomValues[1].toString(16)}`;
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

const safeDecode = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

export const getDisplayFileName = (url: string, fallbackIndex: number): string => {
  const normalizedUrl = url.trim().replace(/&amp;/g, '&');
  if (!normalizedUrl) return `File ${fallbackIndex + 1}`;

  let path = normalizedUrl;

  if (/^https?:\/\//i.test(normalizedUrl)) {
    try {
      const parsed = new URL(normalizedUrl);
      if (parsed.pathname.includes('/o/')) {
        const storageObjectPath = parsed.pathname.split('/o/')[1];
        path = storageObjectPath ? safeDecode(storageObjectPath) : safeDecode(parsed.pathname);
      } else {
        path = safeDecode(parsed.pathname);
      }
    } catch {
      path = normalizedUrl;
    }
  }

  const pathWithoutQuery = safeDecode(path.split('?')[0]);
  const pathSegments = pathWithoutQuery.split('/').filter(Boolean);
  const fileName = pathSegments[pathSegments.length - 1];
  return fileName || `File ${fallbackIndex + 1}`;
};
