// Makes paths like 'assets/images/a.jpg' work under any GitHub Pages base path.
export const asset = (path) =>
  /^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const navLinks = [
  ['About', 'about'], ['Services', 'services'], ['Work', 'work'],
  ['Tools', 'tools'], ['Client Portal', 'portal'], ['Contact', 'contact'],
];

// Turns any common YouTube link into an embeddable one.
export const youtubeEmbed = (url) => {
  const id = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/)?.[1];
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
};
