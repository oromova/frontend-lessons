import Container from "@/components/ui/Container";
import Privacy, { metadata as privacyMetadata } from "@/content/pages/privacy.mdx";

export const metadata = {
  title: privacyMetadata.title,
  description: privacyMetadata.description,
};

export default function PrivacyPage() {
  return (
    <main className="bg-surface py-12 md:py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold md:text-4xl">{privacyMetadata.title}</h1>
          <p className="mt-2 text-sm text-muted">Oxirgi yangilanish: {privacyMetadata.updatedAt}</p>

          <article className="prose mt-8 max-w-none rounded-2xl bg-white p-6 md:p-9 prose-headings:font-semibold prose-a:text-royal">
            <Privacy />
          </article>
        </div>
      </Container>
    </main>
  );
}