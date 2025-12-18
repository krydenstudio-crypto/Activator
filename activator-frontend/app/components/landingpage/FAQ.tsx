'use client';

export function FAQ() {
  const faqs = [
    {
      id: 1,
      question: 'How does the verification system work?',
      answer:
        'Our multi-layer verification combines on-chain data, API integrations, and AI detection to ensure authentic participation.',
    },
    {
      id: 2,
      question: 'What platforms are supported?',
      answer:
        'We support X (Twitter), Farcaster, Base, Telegram, Discord, and more platforms are being added regularly.',
    },
    {
      id: 3,
      question: 'How are rewards distributed?',
      answer:
        'Rewards are distributed automatically through smart contracts once verification is complete, ensuring transparency and security.',
    },
  ];

  return (
    <section className="relative bg-zinc-50 pb-0 pt-20 px-4 sm:px-6 lg:px-8 dark:bg-black">
      <div className="mx-auto max-w-4xl lg:max-w-5xl">
        {/* Main Title */}
        <h2 className="mb-12 text-center text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
          Frequently Asked Questions
        </h2>

        {/* FAQ Cards */}
        <div className="mb-12 space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-6 dark:border-zinc-800 dark:bg-[#1F2937]"
            >
              {/* Question */}
              <h3 className="mb-3 text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl">
                {faq.question}
              </h3>
              {/* Answer */}
              <p className="text-zinc-600 dark:text-zinc-400">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="relative z-10 pb-0 text-center">
          <p className="mb-6 text-lg text-zinc-900 dark:text-white">
            You've got more questions?
          </p>
          <button className="rounded-lg border-2 border-zinc-300 bg-zinc-200 px-8 py-3 text-base font-semibold text-zinc-900 transition-colors hover:bg-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700">
            Contact support
          </button>
        </div>
      </div>
    </section>
  );
}

