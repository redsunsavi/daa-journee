import StubPage from "@/components/layout/StubPage";

export const metadata = { title: "База от стилиста — daa.journée" };

export default function StylistBaseStub() {
  return (
    <StubPage
      caption="Обучение"
      title="База"
      italic="от стилиста"
      description="Курс из трёх модулей о том, как собрать работающий капсульный гардероб. Появится в следующих коммитах."
      ctaHref="/stylist/videos"
      ctaLabel="Смотреть видео"
    />
  );
}
