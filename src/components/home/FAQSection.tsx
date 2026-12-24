
const faqs = [
  {
    question: "What is KaruKotha?",
    answer:
      "KaruKotha is a marketplace where you can discover traditional Bangladeshi handicrafts and modern handmade creations from independent creators and small businesses.",
  },
  {
    question: "What types of products can I find?",
    answer:
      "You can explore Nakshi Kantha, bamboo and cane products, clay and pottery, gypsum decor, resin art, and other handmade creations.",
  },
  {
    question: "How can I place an order?",
    answer:
      "Browse the collection, choose a product, and follow the ordering process when shopping features become available.",
  },
  {
    question: "Are the products handmade?",
    answer:
      "KaruKotha focuses on handmade creations from independent makers and small businesses.",
  },
  {
    question: "Can I become a seller?",
    answer:
      "Yes. Independent creators and small businesses can apply to join KaruKotha as sellers.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Order tracking information will be available through your account once the order management features are active.",
  },
  {
    question: "What payment methods are supported?",
    answer:
      "Available payment methods will be shown during checkout when the payment feature is available.",
  },
  {
    question: "How can I contact KaruKotha?",
    answer:
      "You can contact the KaruKotha support team through the support channels provided on the website.",
  },
];

export default function FAQSection() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B4935]">
            FAQ
          </span>

          <h2 className="mt-4 text-3xl font-semibold text-[#292722] sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-[#625D53]">
            Everything you need to know about KaruKotha.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[#E8DFD1] bg-[#F8F5EF] px-5 py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-[#292722] marker:content-none">
                <span>{faq.question}</span>
                <span className="text-xl text-[#8B4935] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 text-sm leading-7 text-[#625D53]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
