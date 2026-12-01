import type { Tool } from './ipc';

/**
 * « Bientôt » : rien à installer pour l'instant. Un outil seulement web, avec sa version web, est
 * déjà utilisable ; un outil à installer (application, overlay) reste « Bientôt » sans téléchargement.
 */
export const isSoon = (tool: Pick<Tool, 'available' | 'kinds' | 'status' | 'webUrl'>): boolean => {
  const webOnly = tool.webUrl !== null && tool.kinds.every((k) => k === 'web');
  return !tool.available && (tool.status === 'en-developpement' || !webOnly);
};
