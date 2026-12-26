// ✏️ EDIT ME: software list.
// level: leave '' to hide, or write your own, e.g. 'Advanced'.
// logo:  optional. Put an official logo file in public/assets/images/ and write its path here.
//        Without one, a coloured lettermark (mark + color) is shown.
const t = (name, mark, color, level = '', logo = '') => ({ name, mark, color, level, logo });

export const toolGroups = [
  { group: 'Video Editing', tools: [
    t('Adobe Premiere Pro', 'Pr', '#9999ff'),
    t('DaVinci Resolve', 'DR', '#ff8a5b'),
    t('CapCut', 'CC', '#e8e8e8'),
  ] },
  { group: 'Motion Graphics & Animation', tools: [
    t('Adobe After Effects', 'Ae', '#cf96fd'),
    t('Adobe Animate', 'An', '#ff6f61'),
    t('Character Animation', 'CA', '#4fd1c5'),
    t('Blender', 'Bl', '#f5792a'),
  ] },
  { group: 'Graphic Design', tools: [
    t('Adobe Photoshop', 'Ps', '#31a8ff'),
    t('Adobe Illustrator', 'Ai', '#ff9a00'),
  ] },
  { group: 'Audio Editing', tools: [
    t('Audacity', 'Au', '#5b8cff'),
    t('Adobe Audition', 'Au', '#00e4bb'),
    t('Adobe Podcast', 'Po', '#c58cff'),
  ] },
  { group: 'Microsoft Productivity', tools: [
    t('Microsoft Word', 'W', '#4a8fe7'),
    t('Microsoft Excel', 'X', '#33b36b'),
    t('Microsoft PowerPoint', 'P', '#e8643c'),
  ] },
];
