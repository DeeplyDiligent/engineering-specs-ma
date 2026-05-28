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

export const getDisplayFileName = (url: string, fallbackIndex: number): string => {
  const encodedFileName = url.split('/').pop();
  return encodedFileName ? decodeURIComponent(encodedFileName) : `File ${fallbackIndex + 1}`;
};
