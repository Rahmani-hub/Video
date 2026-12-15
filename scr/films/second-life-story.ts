/**
 * STORY LAYER
 * Second Life: Blood Elf
 * Timeline, narration, and caption timing. Visual components live in the
 * matching shapes and style files.
 */

export const SECOND_LIFE_WIDTH = 1080;
export const SECOND_LIFE_HEIGHT = 1350;
export const SECOND_LIFE_FPS = 30;
export const SECOND_LIFE_DURATION_IN_FRAMES = 55 * SECOND_LIFE_FPS;

export type SecondLifeBeat = {
  id: "future" | "feng-lan" | "transformation" | "crowd" | "monster-hunt" | "blood-elf";
  title: string;
  start: number;
  end: number;
  captionLines: string[];
};

export const SECOND_LIFE_NARRATION =
  "Bayangkan, di tahun 2100, sebuah game online hadir dengan tingkat realisme mencapai 99 persen. Namanya Second Life. " +
  "Seorang gadis bernama Feng Lan memutuskan mencoba game tersebut. Ingin membuktikan bahwa dirinya mampu menjadi petarung hebat, ia membuat keputusan yang tidak biasa. " +
  "Ia mengubah karakternya menjadi seorang pria elf yang sangat tampan dan memberinya nama Pangeran. " +
  "Namun, masalah langsung muncul. Begitu memasuki permainan, para pemain wanita berbondong-bondong mengejarnya! " +
  "Saat mulai berburu monster, Pangeran justru menemukan bakat bertarung yang aneh. Ia mengalahkan monster menggunakan tendangan dan teknik seperti sedang mengolah bahan masakan! " +
  "Tanpa disadari, gaya bertarungnya yang brutal membuatnya mendapat julukan mengerikan, yaitu Blood Elf. Inilah awal petualangan Pangeran di dunia Second Life!";

/**
 * Six-beat edit. Beat ranges are [start, end), at 30 fps.
 * Caption text preserves the complete supplied narration.
 */
export const SECOND_LIFE_BEATS: SecondLifeBeat[] = [
  {
    id: "future",
    title: "Dunia tahun 2100",
    start: 0,
    end: 240,
    captionLines: [
      "Bayangkan, di tahun 2100, sebuah game online",
      "hadir dengan tingkat realisme mencapai 99 persen.",
      "Namanya Second Life.",
    ],
  },
  {
    id: "feng-lan",
    title: "Feng Lan mencoba game",
    start: 240,
    end: 480,
    captionLines: [
      "Seorang gadis bernama Feng Lan memutuskan",
      "mencoba game tersebut. Ingin membuktikan bahwa",
      "dirinya mampu menjadi petarung hebat, ia",
      "membuat keputusan yang tidak biasa.",
    ],
  },
  {
    id: "transformation",
    title: "Lahirnya Pangeran",
    start: 480,
    end: 720,
    captionLines: [
      "Ia mengubah karakternya menjadi seorang pria elf",
      "yang sangat tampan dan memberinya nama Pangeran.",
    ],
  },
  {
    id: "crowd",
    title: "Dikejar pemain wanita",
    start: 720,
    end: 990,
    captionLines: [
      "Namun, masalah langsung muncul. Begitu memasuki",
      "permainan, para pemain wanita berbondong-bondong",
      "mengejarnya!",
    ],
  },
  {
    id: "monster-hunt",
    title: "Teknik bertarung yang aneh",
    start: 990,
    end: 1350,
    captionLines: [
      "Saat mulai berburu monster, Pangeran justru",
      "menemukan bakat bertarung yang aneh. Ia",
      "mengalahkan monster menggunakan tendangan dan",
      "teknik seperti sedang mengolah bahan masakan!",
    ],
  },
  {
    id: "blood-elf",
    title: "Julukan Blood Elf",
    start: 1350,
    end: 1650,
    captionLines: [
      "Tanpa disadari, gaya bertarungnya yang brutal",
      "membuatnya mendapat julukan mengerikan, yaitu",
      "Blood Elf. Inilah awal petualangan Pangeran",
      "di dunia Second Life!",
    ],
  },
];

export const getSecondLifeBeat = (frame: number): SecondLifeBeat => {
  const safeFrame = Math.max(0, Math.min(SECOND_LIFE_DURATION_IN_FRAMES - 1, frame));
  return SECOND_LIFE_BEATS.find((beat) => safeFrame >= beat.start && safeFrame < beat.end) ?? SECOND_LIFE_BEATS[0];
};

export const getSecondLifeBeatProgress = (frame: number, beat: SecondLifeBeat): number => {
  const span = Math.max(1, beat.end - beat.start);
  return Math.max(0, Math.min(1, (frame - beat.start) / span));
};
