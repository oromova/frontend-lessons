import Container from "@/components/ui/Container";

const faqs = [
  {
    question: "Darslar haqiqatan bepulmi?",
    answer: "Ha. Barcha darslar va intervyu savollari bepul.",
  },
  {
    question: "Dasturlashni umuman bilmasam, qayerdan boshlayman?",
    answer: "HTML kursidan boshlang. Kurslar tartib bilan joylashgan: har biri oldingisidagi bilimga tayanadi.",
  },
  {
    question: "Progressim qayerda saqlanadi?",
    answer: "Akkauntingizda. Istalgan qurilmadan kirsangiz, to'xtagan joyingizdan davom etasiz.",
  },
  {
    question: "Video darslar ham bormi?",
    answer: "Hozircha darslar matn va kod misollari bilan. Video darslar keyinroq qo'shiladi.",
  },
  {
    question: "Darslar ishga kirishga yordam beradimi?",
    answer:
      "Albatta yordam beradi, agar darslarni o'qib, mashqlarni o'zingiz bajarib borsangiz. Kurslar junior frontend dasturchidan kutiladigan bilimlarni qamrab oladi, intervyu savollari esa ish suhbatiga tayyorlaydi. O'rganganlaringizni kichik loyihalarda qo'llasangiz, portfoliongiz ham tayyor bo'ladi.",
  },
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-surface">
      <Container className="grid grid-cols-1 gap-12 py-20 md:py-24 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 id="faq-title" className="text-3xl font-semibold">
            Ko'p beriladigan savollar
          </h2>
          <p className="mt-3 text-muted">
            Javob topmadingizmi?{" "}
            <a
              href="https://t.me/yulduz_oromova"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-royal underline-offset-4 hover:underline"
            >
              Telegram orqali yozing.
            </a>
          </p>
        </div>

        <ul className="flex flex-col gap-3.5">
          {faqs.map((faq, index) => (
            <li key={faq.question}>
              <details className="group rounded-2xl bg-white px-5 py-5 md:px-7">
                <summary className="flex cursor-pointer list-none items-center gap-4 font-semibold md:gap-6 md:text-lg [&::-webkit-details-marker]:hidden">
                  <span className="w-7 shrink-0 text-base text-royal">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{faq.question}</span>
                  <span aria-hidden="true" className="text-2xl font-normal text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 pl-11 leading-relaxed text-muted md:pl-13">{faq.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}