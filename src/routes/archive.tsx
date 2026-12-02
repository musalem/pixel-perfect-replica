import { createFileRoute } from "@tanstack/react-router";
import { RamadanExperience } from "@/components/ramadan/RamadanExperience";

export const Route = createFileRoute("/archive")({
  head: () => ({
    meta: [
      { title: "أرشيف الذكريات | رمضان زمان" },
      {
        name: "description",
        content:
          "ابحث في أرشيف رمضان زمان حسب القناة والفترة، واعرف العناوين المتاحة للمشاهدة والعينات التوضيحية.",
      },
      { property: "og:title", content: "أرشيف الذكريات | رمضان زمان" },
      { property: "og:description", content: "حالة مشاهدة واضحة لكل عنوان في أرشيف رمضان زمان." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArchiveRoute,
});

function ArchiveRoute() {
  return <RamadanExperience section="archive" />;
}
