/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Replace the ids to use your own photos.
 */
export type Photo = { id: string; alt: string; by: string };
const p = (id: string, alt: string, by: string): Photo => ({ id, alt, by });

/** Sized, auto-format CDN URL. Unsplash serves CORS headers, so these also work as WebGL textures. */
export const photoUrl = (img: Photo, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

/** Cover photo for each case study, keyed by project slug. */
export const projectPhotos: Record<string, Photo> = {
  "tidal-archive": p("1565733293285-77aa342b22dd", "Aerial view of dark blue ocean with white surf", "unstable_affliction"),
  "solstice-festival": p("1772550018808-ebbcc271726c", "Silhouettes of people watching a glowing light installation", "stelath"),
  "verdant-studio": p("1693517596637-8190ac7afc0e", "Tall building covered in plants", "zachr1992"),
  "pulse-app": p("1579586337278-3befd40fd17a", "Smartwatch with a dark textured band", "sdaoudi"),
  "monolith-records": p("1603048588665-791ca8aea617", "Black vinyl record spinning on a turntable", "a_ndrecip"),
  "atlas-of-light": p("1528722828814-77b9b83aafb2", "The Milky Way glowing blue and purple", "andyjh07"),
};

export const portrait = p("1762709412743-3395ed866302", "Portrait of Ayaan Rahman in dappled sunlight", "al_kaium");

/** CSS background for a photo with a palette-tinted overlay. */
export const photoBg = (img: Photo, w: number, tint: readonly string[], h?: number) =>
  `linear-gradient(135deg, ${tint[0]}cc, ${tint[1]}55), url("${photoUrl(img, w, h)}") center / cover no-repeat`;
