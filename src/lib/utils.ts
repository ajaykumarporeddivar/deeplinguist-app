import { merge } from 'tailwind-merge';
import clsx from 'clsx';
import { v4 as uuidv4 } from 'uuid';

export const cn = (...inputs: string[]) => {
  return merge(clsx(inputs));
};

export const formatRelativeTime = (iso: string) => {
  if (!iso) return '';

  const date = new Date(iso);
  const diff = new Date().getTime() - date.getTime();

  if (diff < 60000) return '1 minute ago';
  if (diff < 3600000) return Math.floor(diff / 60000) + ' minutes ago';
  if (diff < 86400000) return Math.floor(diff / 3600000) + ' hours ago';
  if (diff < 604800000) return Math.floor(diff / 86400000) + ' days ago';
  if (diff < 2592000000) return Math.floor(diff / 604800000) + ' weeks ago';

  return iso;
};

export const truncate = (str: string, len: number) => {
  if (str.length <= len) return str;

  return str.substring(0, len) + '...';
};

export const capitalize = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const generateId = () => {
  const uuid = uuidv4();
  return uuid.length === 36 ? `id-${uuid.slice(0, 8)}${uuid.slice(9, 13)}${uuid.slice(14, 18)}` : `id-${Math.random().toString(36).slice(2, 10)}`;
};