const LearningOutcomes = () => {
  const outcomes = [
    "Understand AI fundamentals",
    "Build robotics projects",
    "Learn coding concepts",
    "Develop problem-solving skills",
    "Create a final AI project"
  ];

  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">
          Learning Outcomes
        </h2>

        <ul className="space-y-3">
          {outcomes.map((item, index) => (
            <li key={index} className="bg-white p-3 rounded shadow">
              ✅ {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default LearningOutcomes;