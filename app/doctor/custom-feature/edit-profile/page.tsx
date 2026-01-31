// app/edit-profile/page.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Upload, X, Check, Camera } from "lucide-react";

export default function EditProfilePage() {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [uploadingId, setUploadingId] = useState(false);
  const [uploadingLicense, setUploadingLicense] = useState(false);
  const [idFileName, setIdFileName] = useState("");
  const [licenseFileName, setLicenseFileName] = useState("");
  
  const [formData, setFormData] = useState({
    fullName: "John Parker",
    email: "someone@gmail.com",
    phone: "+8801600203051",
    about: "",
    specialty: "",
    mdcnNumber: "",
    country: "",
    licenseNumber: "",
    licenseExpiry: "",
    hospital: "",
    experience: ""
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIdUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingId(true);
      setIdFileName(file.name);
      setTimeout(() => setUploadingId(false), 1500);
    }
  };

  const handleLicenseUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingLicense(true);
      setLicenseFileName(file.name);
      setTimeout(() => setUploadingLicense(false), 1500);
    }
  };

  const handleSubmit = () => {
    setShowSuccessModal(true);
    setTimeout(() => {
      setShowSuccessModal(false);
    }, 2000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-9xl mx-auto bg-white rounded-2xl shadow-sm overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200 flex items-center gap-4 bg-white sticky top-0 z-10">
          <Link href="/doctor/setting">
            <button className="text-gray-600 hover:text-gray-900 text-2xl transition-all duration-200 hover:scale-110 active:scale-95">
              <ArrowLeft size={28} />
            </button>
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">Edit Profile</h1>
        </div>

        {/* Profile Photo */}
        <div className="px-6 pt-8 pb-6 flex flex-col items-center animate-slideDown">
          <div className="relative group">
            <div className="relative w-28 h-28 rounded-full overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-105">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <svg className="w-14 h-14" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Camera className="text-white" size={32} />
              </div>
            </div>
            <label className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-blue-700 transition-all duration-200 active:scale-90">
              <Upload size={20} className="text-white" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
          <p className="mt-4 text-sm text-gray-600 font-medium">Change profile photo</p>
        </div>

        {/* Personal Details */}
        <div className="px-6 pb-8 border-b border-gray-200 animate-slideUp" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Personal Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Full Name"
              />
            </div>

            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Email"
              />
            </div>

            <div className="md:col-span-2 transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Phone number"
              />
            </div>

            <div className="md:col-span-2 transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">About Yourself</label>
              <textarea
                rows={4}
                value={formData.about}
                onChange={(e) => handleChange('about', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200"
                placeholder="Type here..."
              />
            </div>
          </div>
        </div>

        {/* Professional Credentials */}
        <div className="px-6 py-8 border-b border-gray-200 animate-slideUp" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Professional Credentials</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Medical Specialty</label>
              <input
                type="text"
                value={formData.specialty}
                onChange={(e) => handleChange('specialty', e.target.value)}
                placeholder="e.g. cardiologist"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">MDCN Number</label>
              <input
                type="text"
                value={formData.mdcnNumber}
                onChange={(e) => handleChange('mdcnNumber', e.target.value)}
                placeholder="Enter your MDCN Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Choose Your Country</label>
              <select 
                value={formData.country}
                onChange={(e) => handleChange('country', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              >
                <option value="">Choose Country</option>
                <option value="BD">Bangladesh</option>
                <option value="US">United States</option>
                <option value="UK">United Kingdom</option>
                <option value="IN">India</option>
              </select>
            </div>

            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Medical License Number</label>
              <input
                type="text"
                value={formData.licenseNumber}
                onChange={(e) => handleChange('licenseNumber', e.target.value)}
                placeholder="Enter License Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">License Expiry date</label>
              <input
                type="date"
                value={formData.licenseExpiry}
                onChange={(e) => handleChange('licenseExpiry', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Hospital/Clinic</label>
              <input
                type="text"
                value={formData.hospital}
                onChange={(e) => handleChange('hospital', e.target.value)}
                placeholder="Enter Clinic/Hospital Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            <div className="md:col-span-2 transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Years Of Experience</label>
              <input
                type="number"
                value={formData.experience}
                onChange={(e) => handleChange('experience', e.target.value)}
                placeholder="Years Of Experience"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
        </div>

        {/* Documentation Uploads */}
        <div className="px-6 py-8 border-b border-gray-200 animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Documentation Uploads</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Upload National ID</label>
              <label className={`group relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[180px] ${
                uploadingId ? 'border-blue-500 bg-blue-50' : idFileName ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
              }`}>
                {uploadingId ? (
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent" />
                ) : idFileName ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center animate-scaleIn">
                      <Check size={32} className="text-white" />
                    </div>
                    <p className="text-sm font-medium text-green-700">{idFileName}</p>
                  </div>
                ) : (
                  <>
                    <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">☁️</div>
                    <p className="text-sm text-gray-600 font-medium">Click to upload National ID</p>
                    <p className="text-xs text-gray-500 mt-2">JPG, PNG (Max 5MB)</p>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleIdUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Upload Medical License</label>
              <label className={`group relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[180px] ${
                uploadingLicense ? 'border-blue-500 bg-blue-50' : licenseFileName ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
              }`}>
                {uploadingLicense ? (
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent" />
                ) : licenseFileName ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center animate-scaleIn">
                      <Check size={32} className="text-white" />
                    </div>
                    <p className="text-sm font-medium text-green-700">{licenseFileName}</p>
                  </div>
                ) : (
                  <>
                    <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">☁️</div>
                    <p className="text-sm text-gray-600 font-medium">Click to upload Medical License</p>
                    <p className="text-xs text-gray-500 mt-2">JPG, PNG (Max 5MB)</p>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLicenseUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="px-6 py-6 animate-slideUp" style={{ animationDelay: '0.4s' }}>
          <button 
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 transform"
          >
            Submit For Verification
          </button>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 animate-fadeIn">
          <div className="bg-white rounded-2xl p-8 shadow-2xl text-center animate-scaleIn max-w-sm">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Check size={40} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Success!</h3>
            <p className="text-gray-600">Your profile has been submitted for verification.</p>
          </div>
        </div>
      )}

      
    </div>
  );
}