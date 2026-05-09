import VideoSlider from "@/components/sections/VideoSlider";
import { RevealLines } from "@/components/ui/Reveal";

export const metadata = { title: "Видео от стилиста — daa.journée" };

export default function StylistVideosPage() {
  return (
    <>
      <section className="pt-40 pb-12">
        <div className="container-x">
          <div className="caption text-fg-muted mb-6">Стилист daa.journée</div>
          <h1 className="h-display max-w-[16ch]">
            <span className="block">
              <RevealLines text="Видео" />
            </span>
            <span className="block italic">
              <RevealLines text="от стилиста" stagger={0.06} />
            </span>
          </h1>
        </div>
      </section>
      <VideoSlider />
    </>
  );
}
