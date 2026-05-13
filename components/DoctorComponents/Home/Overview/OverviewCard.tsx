import { StatCardProps } from "@/lib/interface/Home/Doctor/doctor.home";

function StatCard({ icon, label, value, subValue, colored = false }: StatCardProps) {
  // Define color schemes for different card types
  const getColorScheme = () => {
    if (label === "Patients") {
      return {
        bg: "bg-blue-50",
        icon: "bg-blue-500 text-white",
        gradient: "hover:from-blue-100 hover:to-blue-50"
      };
    } else if (label === "Appointment") {
      return {
        bg: "bg-teal-50",
        icon: "bg-teal-500 text-white",
        gradient: "hover:from-teal-100 hover:to-teal-50"
      };
    } else if (label === "Ratings") {
      return {
        bg: "bg-orange-50",
        icon: "bg-orange-500 text-white",
        gradient: "hover:from-orange-100 hover:to-orange-50"
      };
    } else if (label === "Earning") {
      return {
        bg: "bg-yellow-50",
        icon: "bg-yellow-500 text-white",
        gradient: "hover:from-yellow-100 hover:to-yellow-50"
      };
    }
    return {
      bg: "bg-gray-50",
      icon: "bg-gray-500 text-white",
      gradient: "hover:from-gray-100 hover:to-gray-50"
    };
  };

  const colors = getColorScheme();

  return (
    <div 
      className={`
        ${colors.bg} 
        rounded-xl p-5 
        transform transition-all duration-300 ease-out
        hover:scale-105 
        hover:shadow-2xl 
        hover:-translate-y-1
        cursor-pointer
        border border-transparent
        hover:border-white
        group
        bg-gradient-to-br ${colors.gradient}
      `}
    >
      <div className="flex items-center gap-3">
        <div 
          className={`
            p-3 rounded-lg ${colors.icon}
            transform transition-all duration-300
            group-hover:rotate-12 group-hover:scale-110
            shadow-md group-hover:shadow-xl
          `}
        >
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-sm text-gray-500 mb-1 transition-colors duration-300 group-hover:text-gray-700">
            {label}
          </p>
          <p className="text-2xl font-bold text-gray-900 transition-all duration-300 group-hover:text-3xl">
            {value}
          </p>
          {subValue && (
            <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1 transition-all duration-300 group-hover:text-yellow-500">
              <span className="inline-block transition-transform duration-300 group-hover:scale-125 group-hover:rotate-180">
                ★
              </span> 
              {subValue}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default StatCard;
