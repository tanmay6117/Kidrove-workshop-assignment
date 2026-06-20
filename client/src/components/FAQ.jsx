const FAQ = () => {
  const faqs = [
    {
      question: "Do students need coding experience?",
      answer: "No, beginners are welcome."
    },
    {
      question: "Will recordings be available?",
      answer: "Yes, recordings will be shared."
    },
    {
      question: "What device is required?",
      answer: "A laptop with internet access."
    }
  ];

  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">
          Frequently Asked Questions
        </h2>

        {faqs.map((faq, index) => (
          <details key={index} className="mb-4 border p-4 rounded">
            <summary className="cursor-pointer font-semibold">
              {faq.question}
            </summary>

            <p className="mt-2">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FAQ;