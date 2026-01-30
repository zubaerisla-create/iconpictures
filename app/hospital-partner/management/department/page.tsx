// app/page.tsx
export default function page() {
  const departments = [
    {
      name: "Emergency",
      doctors: 8,
      patients: 230,
    },
    {
      name: "ICU",
      doctors: 12,
      patients: 45,
    },
    {
      name: "Radiology",
      doctors: 6,
      patients: 156,
    },
    {
      name: "Laboratory",
      doctors: 15,
      patients: 156,
    },
    {
      name: "Pharmacy",
      doctors: 8,
      patients: 230,
    },
    {
      name: "Surgery",
      doctors: 10,
      patients: 230,
    },
  ];

  return (
    <div className=" bg-gray-50 px-4 sm:px-6 ">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
       

          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow-sm hover:bg-white-700 transition">
            <span>+</span>
            <span>Add</span>
          </button>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {departments.map((dept) => (
            <div
              key={dept.name}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Department Title */}
              <div className="bg-white px-6 py-3">
                <h3 className="text-lg font-semibold text-black">
                  {dept.name}
                </h3>
              </div>

              {/* Stats */}
              <div className="p-6 space-y-5">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-600">Doctors</span>
                  <span className="text-lg font-semibold text-gray-900">
                    {dept.doctors}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-600">
                    Patients Served
                  </span>
                  <span className="text-lg font-semibold text-gray-900">
                    {dept.patients}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}