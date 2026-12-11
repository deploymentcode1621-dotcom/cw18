import { FindUs } from "@/components/home/FindUs";
import { PhotoGallery } from "@/components/gallery/PhotoGallery";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { galleryText as text } from "@/content/gallery";
import { t } from "@/i18n/config";
import { getLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: LocaleParams) {
  return pageMetadata(await getLocale(params), "/gallery", text.seoTitle, text.intro);
}

export default async function GalleryPage({ params }: LocaleParams) {
  const locale = await getLocale(params);
  const title = t(text.title, locale);
  return (
    <>
      <PageHeader locale={locale} title={title} intro={t(text.intro, locale)} crumbs={[{ name: title, path: "/gallery" }]} image="reception-wide" />
      <section className="shell py-14">
        <PhotoGallery locale={locale} />
      </section>
      <FindUs locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}
