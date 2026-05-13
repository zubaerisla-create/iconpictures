// app/edit-profile/page.tsx
"use client";
import Link from "next/link";
import { useState, useEffect, useRef, startTransition } from "react";
import { ArrowLeft, Upload, X, Check, Camera } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/lib/store/hooks";
import { useUpdateDoctorProfileMutation, useGetDoctorProfileQuery } from "@/lib/store/slices/doctorApiSlice";
import { useGetCurrentUserQuery, useUpdateCurrentUserMutation } from "@/lib/store/slices/userApiSlice";
import { updateUser } from "@/lib/store/slices/authSlice";

interface DoctorProfile {
  id?: string;
  national_id?: string;
  medical_license_number?: string;
  mdcn_number?: string;
  specialization?: string;
  degree?: string;
  years_of_experience?: number;
  country?: string;
  current_hospital?: string;
  bio?: string;
  license_document?: string;
  is_verified?: boolean;
  is_profile_info_complete?: boolean;
}

export default function EditProfilePage() {
  const dispatch = useAppDispatch();
  const { user, accessToken } = useAppSelector((state) => state.auth);

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [uploadingId, setUploadingId] = useState(false);
  const [uploadingLicense, setUploadingLicense] = useState(false);
  const [idFile, setIdFile] = useState<File | null>(null);
  const [licenseFile, setLicenseFile] = useState<File | null>(null);
  const [idFileName, setIdFileName] = useState("");
  const [licenseFileName, setLicenseFileName] = useState("");

  const hasUpdatedRedux = useRef(false);
  const hasInitializedForm = useRef(false);

  const { data: userData, isLoading: isLoadingUser } = useGetCurrentUserQuery(undefined, {
    skip: !accessToken,
  });

  const { data: profileData, isLoading: isLoadingProfile } = useGetDoctorProfileQuery(undefined, {
    skip: !accessToken,
  });

  const [updateDoctorProfile, { isLoading: isUpdatingDoctor, isSuccess: isDoctorSuccess, error: updateError }] = useUpdateDoctorProfileMutation();
  const [updateCurrentUser, { isLoading: isUpdatingUser }] = useUpdateCurrentUserMutation();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    bio: "",
    specialization: "",
    mdcnNumber: "",
    country: "",
    medical_license_number: "",
    current_hospital: "",
    years_of_experience: "",
    national_id: "",
    degree: ""
  });

  // Update Redux store with user data - only once, wrapped in startTransition
  useEffect(() => {
    if (userData && !hasUpdatedRedux.current) {
      const shouldUpdate =
        user?.full_name !== userData.full_name ||
        user?.phone_number !== userData.phone_number ||
        user?.is_user_info_complete !== userData.is_user_info_complete;

      if (shouldUpdate) {
        startTransition(() => {
          dispatch(updateUser({
            full_name: userData.full_name,
            phone_number: userData.phone_number,
            is_user_info_complete: userData.is_user_info_complete,
          }));
        });
      }
      hasUpdatedRedux.current = true;
    }
  }, [userData, user, dispatch]);

  // Initialize form data when both queries are loaded - only once
  useEffect(() => {
    if (userData && profileData && !hasInitializedForm.current) {
      hasInitializedForm.current = true;
      startTransition(() => {
        setFormData({
          fullName: userData.full_name || user?.email?.split('@')[0] || "Doctor",
          phone: userData.phone_number || "",
          bio: profileData.bio || "",
          specialization: profileData.specialization || "",
          mdcnNumber: profileData.mdcn_number || "",
          country: profileData.country || "",
          medical_license_number: profileData.medical_license_number || "",
          current_hospital: profileData.current_hospital || "",
          years_of_experience: profileData.years_of_experience?.toString() || "",
          national_id: profileData.national_id || "",
          degree: profileData.degree || ""
        });
      });
    }
  }, [userData, profileData, user?.email]);

  // Handle API response
  useEffect(() => {
    if (isDoctorSuccess) {
      startTransition(() => {
        setShowSuccessModal(true);
      });
      const timer = setTimeout(() => {
        setShowSuccessModal(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isDoctorSuccess]);

  useEffect(() => {
    if (updateError) {
      console.error("Profile update error:", updateError);
    }
  }, [updateError]);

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
      setIdFile(file);
      setIdFileName(file.name);
      setTimeout(() => setUploadingId(false), 1500);
    }
  };

  const handleLicenseUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingLicense(true);
      setLicenseFile(file);
      setLicenseFileName(file.name);
      setTimeout(() => setUploadingLicense(false), 1500);
    }
  };

  const handleSubmit = async () => {
    try {
      let userUpdateSuccess = false;
      let doctorUpdateSuccess = false;

      if (formData.fullName !== user?.full_name || formData.phone !== user?.phone_number) {
        const userResponse = await updateCurrentUser({
          full_name: formData.fullName,
          phone_number: formData.phone,
        }).unwrap();

        console.log("User updated successfully:", userResponse);
        userUpdateSuccess = true;

        dispatch(updateUser({
          full_name: formData.fullName,
          phone_number: formData.phone,
        }));
      }

      const formDataToSend = new FormData();

      if (formData.national_id && formData.national_id !== profileData?.national_id)
        formDataToSend.append('national_id', formData.national_id);

      if (formData.medical_license_number && formData.medical_license_number !== profileData?.medical_license_number)
        formDataToSend.append('medical_license_number', formData.medical_license_number);

      if (formData.mdcnNumber && formData.mdcnNumber !== profileData?.mdcn_number)
        formDataToSend.append('mdcn_number', formData.mdcnNumber);

      if (formData.specialization && formData.specialization !== profileData?.specialization)
        formDataToSend.append('specialization', formData.specialization);

      if (formData.degree && formData.degree !== profileData?.degree)
        formDataToSend.append('degree', formData.degree);

      if (formData.years_of_experience && formData.years_of_experience !== profileData?.years_of_experience?.toString())
        formDataToSend.append('years_of_experience', formData.years_of_experience);

      if (formData.country && formData.country !== profileData?.country)
        formDataToSend.append('country', formData.country);

      if (formData.current_hospital && formData.current_hospital !== profileData?.current_hospital)
        formDataToSend.append('current_hospital', formData.current_hospital);

      if (formData.bio && formData.bio !== profileData?.bio)
        formDataToSend.append('bio', formData.bio);

      if (licenseFile) {
        formDataToSend.append('license_document', licenseFile);
      }

      if (Array.from(formDataToSend.entries()).length > 0) {
        const doctorResponse = await updateDoctorProfile(formDataToSend).unwrap();
        console.log("Doctor profile updated successfully:", doctorResponse);
        doctorUpdateSuccess = true;
      }

      if (userUpdateSuccess || doctorUpdateSuccess) {
        setShowSuccessModal(true);
        setTimeout(() => {
          setShowSuccessModal(false);
        }, 2000);
      }

    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isLoadingUser || isLoadingProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  const isUpdating = isUpdatingDoctor || isUpdatingUser;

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
          {profileData?.is_verified && (
            <span className="ml-auto bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
              Verified
            </span>
          )}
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
                value={userData?.email || user?.email || ""}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50"
                placeholder="Email"
                disabled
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
              <label className="block text-sm font-medium text-gray-700 mb-2">About Yourself (Bio)</label>
              <textarea
                rows={4}
                value={formData.bio}
                onChange={(e) => handleChange('bio', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200"
                placeholder="Tell us about yourself..."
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
                value={formData.specialization}
                onChange={(e) => handleChange('specialization', e.target.value)}
                placeholder="e.g. Cardiologist"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Degree</label>
              <input
                type="text"
                value={formData.degree}
                onChange={(e) => handleChange('degree', e.target.value)}
                placeholder="e.g. MBBS, MD, FCPS"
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
              <label className="block text-sm font-medium text-gray-700 mb-2">National ID</label>
              <input
                type="text"
                value={formData.national_id}
                onChange={(e) => handleChange('national_id', e.target.value)}
                placeholder="Enter National ID"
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
                <option value="Bangladesh">Bangladesh</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="India">India</option>
                <option value="Pakistan">Pakistan</option>
                <option value="Sri Lanka">Sri Lanka</option>
                <option value="Nepal">Nepal</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Medical License Number</label>
              <input
                type="text"
                value={formData.medical_license_number}
                onChange={(e) => handleChange('medical_license_number', e.target.value)}
                placeholder="Enter License Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div className="transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Hospital/Clinic</label>
              <input
                type="text"
                value={formData.current_hospital}
                onChange={(e) => handleChange('current_hospital', e.target.value)}
                placeholder="Enter Clinic/Hospital Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            <div className="md:col-span-2 transform transition-all duration-200 focus-within:scale-[1.02]">
              <label className="block text-sm font-medium text-gray-700 mb-2">Years Of Experience</label>
              <input
                type="number"
                min="0"
                max="70"
                value={formData.years_of_experience}
                onChange={(e) => handleChange('years_of_experience', e.target.value)}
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
                    <p className="text-xs text-gray-500">Click to change</p>
                  </div>
                ) : profileData?.license_document ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-blue-700">Existing License Document</p>
                    <p className="text-xs text-gray-500">Click to upload new file</p>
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

          {profileData?.is_profile_info_complete && (
            <div className="mt-4 p-3 bg-green-50 rounded-lg flex items-center gap-2">
              <Check size={20} className="text-green-600" />
              <span className="text-sm text-green-700">Your profile information is complete</span>
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="px-6 py-6 animate-slideUp" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={handleSubmit}
            disabled={isUpdating}
            className={`w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 transform ${
              isUpdating ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isUpdating ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                Updating...
              </div>
            ) : (
              'Submit For Verification'
            )}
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
