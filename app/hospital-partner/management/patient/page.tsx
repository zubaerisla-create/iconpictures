// app/page.tsx
import Image from 'next/image';

export default function page() {
  const doctors = [
    {
      name: "Shara jahan",
      specialty: "Cardiologist",
      title: "Cardiac Checkup",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
      patients: 145,
      years: 12,
      consultations: 3,
    },
    {
      name: "Marvin McKinney",
      specialty: "Cardiologist",
      title: "Orthopedic Treatment",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
      patients: 145,
      years: 12,
      consultations: 3,
    },
    {
      name: "Annette Black",
      specialty: "Cardiologist",
      title: "Paediatric Care",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      patients: 145,
      years: 12,
      consultations: 3,
    },
  ];

  return (
    <div className=" bg-gray-50 px-4 sm:px-6 ">
      <div className="mx-auto max-w-4xl">
       
        <div className="space-y-6">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-900">
                  {doctor.title}
                </h2>
                <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {doctor.consultations} consultations
                </span>
              </div>

              {/* Main content */}
              <div className="p-6 flex gap-5">
                {/* Photo */}
                <div className="flex-shrink-0">
                  <div className="relative h-24 w-24 rounded-full overflow-hidden border-4 border-white shadow-sm">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                      priority={index === 0}
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-gray-900 truncate">
                    {doctor.name}
                  </h3>

                  <p className="mt-1 text-base font-medium text-blue-600">
                    {doctor.specialty}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <svg
                        className="h-5 w-5 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                      <span>{doctor.patients} patients</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <svg
                        className="h-5 w-5 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>{doctor.years} years</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}