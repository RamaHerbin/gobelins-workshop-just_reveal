import { Howl } from 'howler';

const globalvolume = 1.

export const bgSound = new Howl({
  src: ['/audio/xp/ambient_bg.mp3'],
  loop: true,
  volume: 0.6 * globalvolume,
  autoplay: false,
});

export const scrollSound = new Howl({
  src: ['/audio/xp/scroll_single.mp3'],
  // deliberately above unity: this one is mixed very low in the source file
  volume: 1.2 * globalvolume,
  autoplay: false,
});

export const shortswooshSound = new Howl({
  src: ['/audio/xp/swoosh2.mp3'],
  volume: 0.5 * globalvolume,
  autoplay: false,
});

// Three voices rotated at random on every event change (see EventInfos.vue).
export const VoxSound1 = new Howl({
  src: ['/audio/vox_news_wet/allemagne.mp3'],
  volume: 0.5 * globalvolume,
  autoplay: false,
});

export const VoxSound2 = new Howl({
  src: ['/audio/vox_news_wet/canada.mp3'],
  volume: 0.5 * globalvolume,
  autoplay: false,
});

export const VoxSound3 = new Howl({
  src: ['/audio/vox_news_wet/indonesia.mp3'],
  volume: 0.5 * globalvolume,
  autoplay: false,
});
