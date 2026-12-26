// ✏️ EDIT ME: your portfolio. Copy one block { ... } to add a project.
//
// image    thumbnail, e.g. 'assets/images/my-poster.jpg'
// youtube  any YouTube link (plays inside the site)
// video    an .mp4, e.g. 'assets/videos/clip.mp4'
// link     any other web page (Behance, Drive file, etc.)
// Leave the ones you don't need as ''.

export const categories = [
  'Video Editing', 'Cinematic Projects', 'Motion Graphics', 'Character Animation',
  'Graphic Design', 'Posters', 'Thumbnails', 'Audio Projects', 'Other Creative Projects',
];

const placeholder = (title, category, software) => ({
  title,
  category,
  software,
  description: 'PLACEHOLDER: describe the brief, your role and the result here.',
  image: 'assets/images/project-placeholder.svg',
  youtube: '',
  video: '',
  link: '',
  isPlaceholder: true, // delete this line once the project is real
});

export const projects = [
  placeholder('Placeholder: Video Edit', 'Video Editing', ['Premiere Pro']),
  placeholder('Placeholder: Cinematic Film', 'Cinematic Projects', ['DaVinci Resolve']),
  placeholder('Placeholder: Motion Piece', 'Motion Graphics', ['After Effects']),
  placeholder('Placeholder: Character Short', 'Character Animation', ['Adobe Animate']),
  placeholder('Placeholder: Brand Visual', 'Graphic Design', ['Illustrator']),
  placeholder('Placeholder: Poster', 'Posters', ['Photoshop']),
  placeholder('Placeholder: Thumbnail Set', 'Thumbnails', ['Photoshop']),
  placeholder('Placeholder: Sound Design', 'Audio Projects', ['Audition']),
  placeholder('Placeholder: Experiment', 'Other Creative Projects', ['Blender']),
];
