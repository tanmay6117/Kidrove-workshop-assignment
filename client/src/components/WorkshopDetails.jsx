const WorkshopDetails = () => {
  const details = [
    ["Age Group", "8-14 Years"],
    ["Duration", "4 Weeks"],
    ["Mode", "Online"],
    ["Fee", "₹2,999"],
    ["Start Date", "15 July 2026"],
  ];

  return (
    <section className="py-10">
      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-4">
        {details.map(([title, value]) => (
          <div
            key={title}
            className="shadow p-4 rounded text-center"
          >
            <h3 className="font-bold">{title}</h3>
            <p>{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkshopDetails;