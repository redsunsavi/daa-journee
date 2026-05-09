import { img } from "./images";

export type VideoCard = {
  id: string;
  title: string;
  duration: string;
  cover: string;
  // YouTube ID — замените на ваши ролики
  youtubeId: string;
};

export const VIDEOS: VideoCard[] = [
  {
    id: "v1",
    title: "Капсула на 7 дней — что подобрать",
    duration: "08:24",
    cover: img("vid-01", 1280, 720),
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: "v2",
    title: "Как составить базу",
    duration: "12:11",
    cover: img("vid-02", 1280, 720),
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: "v3",
    title: "Цвет в гардеробе",
    duration: "06:48",
    cover: img("vid-03", 1280, 720),
    youtubeId: "dQw4w9WgXcQ"
  },
  {
    id: "v4",
    title: "Силуэт и пропорции",
    duration: "10:02",
    cover: img("vid-04", 1280, 720),
    youtubeId: "dQw4w9WgXcQ"
  }
];
