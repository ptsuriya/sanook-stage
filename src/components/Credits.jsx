import { SOUND_CREDITS } from '../audio/credits.js';

/** The recordings ask for credit where they are used; shown on the menu. */
export const Credits = () => (
  <details className="credits">
    <summary>เสียงประกอบจาก Wikimedia Commons ตัดต่อแล้วทุกไฟล์</summary>
    <ul>
      {SOUND_CREDITS.map(({ file, what, url, author, licence }) => (
        <li key={file}>
          {what}: <a href={url}>{author}</a> (
          {licence.url ? <a href={licence.url}>{licence.name}</a> : licence.name})
        </li>
      ))}
    </ul>
  </details>
);
