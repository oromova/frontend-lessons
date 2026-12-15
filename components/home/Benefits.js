import Container from "@/components/ui/Container";

const benefits = [
  { title: "Butunlay bepul", text: "Barcha darslar va intervyu savollari bepul. Ro'yxatdan o'tish shart emas." },
  { title: "O'zbek tilida", text: "Murakkab atamalar oddiy so'zlar va hayotiy misollar bilan tushuntiriladi." },
  { title: "Amaliy mashqlar", text: "Har dars oxirida o'zingiz yozadigan kichik vazifa va uning yechimi bor." },
  { title: "Tartibli o'quv yo'li", text: "HTML'dan Next.js'gacha: qaysi mavzudan keyin qaysi biri kelishi aniq." },
  { title: "Progress kuzatish", text: "Qaysi darslarni tugatganingiz va qancha qolgani profilingizda ko'rinadi." },
  { title: "Intervyuga tayyorlov", text: "Har mavzu bo'yicha ish suhbatlarida so'raladigan savollar va javoblar." },
];

export default function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="py-20 md:py-28">
      <Container>
        <h2 id="benefits-title" className="text-center text-3xl font-semibold md:text-4xl">
          Nima uchun aynan Frontend UZ?
        </h2>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <li key={benefit.title} className="rounded-2xl bg-surface px-7 py-8">
              <span className="grid size-8 place-items-center rounded-md bg-royal text-sm font-semibold text-white">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{benefit.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{benefit.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}