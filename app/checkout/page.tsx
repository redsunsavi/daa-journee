import StubPage from "@/components/layout/StubPage";

export const metadata = { title: "Оформление заказа — daa.journée" };

export default function CheckoutStub() {
  return (
    <StubPage
      caption="Чекаут"
      title="Оформление"
      italic="заказа"
      description="Пошаговая форма (контакты → адрес → оплата → подтверждение) с интеграцией ЮKassa / СБП появится в следующих коммитах."
      ctaHref="/catalog"
      ctaLabel="В каталог"
    />
  );
}
