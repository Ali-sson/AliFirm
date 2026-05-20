import {
  FaHandshake,
  FaUsers,
  FaLightbulb,
  FaLeaf,
  FaPeopleArrows,
  FaAward,
} from "react-icons/fa";

function CoreValues() {
  const values = [
    {
      icon: <FaHandshake />,
      title: "Integrity",
      description:
        "We uphold honesty, transparency, and fairness in every interaction with farmers, buyers, and partners.",
      color: "text-blue-600 bg-blue-100",
      bg: "bg-blue-50",
    },
    {
      icon: <FaUsers />,
      title: "Empowerment",
      description:
        "We are committed to empowering farmers with access to market information, opportunities, and support.",
      color: "text-green-600 bg-green-100",
      bg: "bg-green-50",
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description:
        "We embrace technology and creative solutions to improve agricultural trade and productivity.",
      color: "text-yellow-600 bg-yellow-100",
        bg: "bg-yellow-50",
    },
    {
      icon: <FaLeaf />,
      title: "Sustainability",
      description:
        "We promote agricultural practices and business models that ensure long-term growth and environmental responsibility.",
      color: "text-emerald-600 bg-emerald-100",
         bg: "bg-emerald-50",
    },
    {
      icon: <FaPeopleArrows />,
      title: "Collaboration",
      description:
        "We believe in building strong partnerships and connecting stakeholders across the agricultural value chain.",
      color: "text-purple-600 bg-purple-100",
        bg: "bg-purple-50",
    },
    {
      icon: <FaAward />,
      title: "Excellence",
      description:
        "We strive to deliver high-quality services and reliable solutions that create lasting impact.",
      color: "text-red-600 bg-red-100",
        bg: "bg-red-50",
    },
  ];

  return (
    <section className="py-10 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Our Core Values
          </h2>
          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            The principles that guide Alifirm in delivering value,
            building trust, and transforming agriculture.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl flex items-center gap-6 shadow-lg hover:shadow-2xl transition duration-300 ${value.bg} `}
            >
              
              {/* Icon */}
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-full text-3xl mb-6 ${value.color}`}
              >
                {value.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                {value.title}
              </h3>

              {/* Description */}
              {/* <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoreValues;