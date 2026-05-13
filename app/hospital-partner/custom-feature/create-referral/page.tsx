// app/referral/create/page.tsx
'use client';

import { useState } from 'react';
import { ArrowLeft, UploadCloud } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CreateReferralPage() {
  const router = useRouter(); 
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('Neurology');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [priority, setPriority] = useState<'Urgent' | 'Regular'>('Regular');
  const [reason, setReason] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);

  const departments = [
    'Neurology',
    'Cardiology',
    'Orthopedics',
    'ENT',
    'General Surgery',
    'Dermatology',
  ];

  const doctors = [
    {
      name: 'Dr. Amina',
      specialty: 'Cardiologist',
      experience: 15,
      rating: 4.8,
      reviews: 86,
      active: selectedDepartment === 'Cardiology',
    },
    {
      name: 'Dr. Morgan',
      specialty: 'Cardiologist',
      experience: 18,
      rating: 4.8,
      reviews: 88,
      active: selectedDepartment === 'Cardiology',
    },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your form submission logic here (API call, etc.)
    console.log({
      patient: selectedPatient,
      department: selectedDepartment,
      doctor: selectedDoctor,
      priority,
      reason,
      file: fileName,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-9xl">
        <div className="flex items-center gap-3 pb-6">
          <button
            onClick={() => router.back()}
            className="text-gray-700 text-2xl hover:text-gray-900"
          >
            <ArrowLeft size={28} />
          </button>

          <h1 className="text-2xl font-semibold text-gray-900">
            Withdraw Funds
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Select Patient */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select patient
            </label>
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            >
              <option value="">Choose a patient</option>
              {/* You would normally map real patients here */}
              <option value="patient-1">John Doe</option>
              <option value="patient-2">Sarah Ahmed</option>
              <option value="patient-3">Rahim Khan</option>
            </select>
          </div>

          {/* Select Department */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Department
            </label>
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => {
                    setSelectedDepartment(dept);
                    setSelectedDoctor(''); // reset doctor when department changes
                  }}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    selectedDepartment === dept
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Select Doctor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Doctor
            </label>
            <div className="space-y-3">
              {doctors
                .filter((d) => d.active)
                .map((doctor) => (
                  <div
                    key={doctor.name}
                    onClick={() => setSelectedDoctor(doctor.name)}
                    className={`flex items-center gap-4 rounded-lg border p-4 cursor-pointer transition-all ${
                      selectedDoctor === doctor.name
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="h-14 w-14 rounded-full bg-gray-200 flex-shrink-0 relative">
                      {/* Using regular img tag instead of Next.js Image */}
                      <img
                        src={`https://i.pravatar.cc/56?u=${doctor.name}`}
                        alt={doctor.name}
                        width={56}
                        height={56}
                        className="rounded-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900">{doctor.name}</h3>
                      <p className="text-sm text-gray-600">
                        {doctor.specialty} • {doctor.experience} years exp
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-yellow-500">★★★★★</span>
                        <span className="text-sm text-gray-600">
                          {doctor.rating} ({doctor.reviews})
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

              {doctors.filter((d) => d.active).length === 0 && (
                <p className="text-gray-500 text-center py-4">
                  No doctors available in this department
                </p>
              )}
            </div>
          </div>

          {/* Priority Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority Level
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setPriority('Urgent')}
                className={`px-5 py-2 rounded-lg font-medium ${
                  priority === 'Urgent'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Urgent
              </button>
              <button
                type="button"
                onClick={() => setPriority('Regular')}
                className={`px-5 py-2 rounded-lg font-medium ${
                  priority === 'Regular'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Regular
              </button>
            </div>
          </div>

          {/* Reason for Referral */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reason for Referral
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
              className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-blue-500 resize-none"
              placeholder="Enter reason..."
              required
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Attach medical Documents
            </label>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">
                  {fileName ? (
                    <span className="font-medium text-blue-600">{fileName}</span>
                  ) : (
                    <>
                      <span className="font-semibold text-blue-600">
                        Select a JPG file to upload
                      </span>
                    </>
                  )}
                </p>
              </div>
              <input
                type="file"
                accept="image/jpeg,image/jpg"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedPatient || !selectedDoctor || !reason}
            >
              Send Referral
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
