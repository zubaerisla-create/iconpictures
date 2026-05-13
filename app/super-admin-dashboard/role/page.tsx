'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pencil, Ban, Trash2, Loader2, Filter, Search, X, CheckCircle, XCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/Label";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DashboardHeader from '../overview/DashboardHeader';
import Swal from 'sweetalert2';
import { useAppSelector } from '@/lib/store/hooks';
import { useGetAdminUsersQuery, useUpdateUserMutation, useDeleteUserMutation, useToggleUserStatusMutation, useVerifyDoctorMutation } from '@/lib/store/slices/adminApiSlice';

interface DoctorProfile {
  id: string;
  national_id: string | null;
  medical_license_number: string | null;
  mdcn_number: string | null;
  specialization: string;
  degree: string;
  years_of_experience: number;
  country: string;
  current_hospital: string;
  bio: string;
  license_document: string | null;
  is_verified: boolean;
  is_profile_info_complete: boolean;
}

interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: string;
  is_active: boolean;
  date_joined: string;
  doctor_profile: DoctorProfile | null;
}

interface FilterParams {
  role: string;
  is_active: string;
  doctor_verified: string;
  search: string;
}

interface VerifyDoctorData {
  national_id: string;
  medical_license_number: string;
  mdcn_number: string;
  specialization: string;
  degree: string;
  years_of_experience: number;
  country: string;
  current_hospital: string;
  bio: string;
  license_document: string;
}

export default function DoctorsPage() {
  const { accessToken } = useAppSelector((state) => state.auth);
  
  // Filter states - default to show only doctors
  const [filters, setFilters] = useState<FilterParams>({
    role: 'DOCTOR', // Always show doctors
    is_active: '',
    doctor_verified: '',
    search: '',
  });
  
  const [debouncedSearch, setDebouncedSearch] = useState('');
  
  // API Queries and Mutations
  const { 
    data: users = [], 
    isLoading, 
    isError, 
    error,
    refetch 
  } = useGetAdminUsersQuery({
    role: 'DOCTOR', // Always filter by doctor role
    is_active: filters.is_active === 'true' ? true : filters.is_active === 'false' ? false : undefined,
    doctor_profile__is_verified: filters.doctor_verified === 'true' ? true : filters.doctor_verified === 'false' ? false : undefined,
    search: debouncedSearch || undefined,
  });
  
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  const [toggleStatus, { isLoading: isToggling }] = useToggleUserStatusMutation();
  const [verifyDoctor, { isLoading: isVerifying }] = useVerifyDoctorMutation();

  // State for modals
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<AdminUser | null>(null);
  
  const [verifyData, setVerifyData] = useState<VerifyDoctorData>({
    national_id: "",
    medical_license_number: "",
    mdcn_number: "",
    specialization: "",
    degree: "",
    years_of_experience: 0,
    country: "",
    current_hospital: "",
    bio: "",
    license_document: "",
  });

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);

    return () => clearTimeout(timer);
  }, [filters.search]);

  // Handle verify modal open
  const handleVerifyClick = (doctor: AdminUser) => {
    setSelectedDoctor(doctor);
    // Pre-fill with existing data if available
    if (doctor.doctor_profile) {
      setVerifyData({
        national_id: doctor.doctor_profile.national_id || "",
        medical_license_number: doctor.doctor_profile.medical_license_number || "",
        mdcn_number: doctor.doctor_profile.mdcn_number || "",
        specialization: doctor.doctor_profile.specialization || "",
        degree: doctor.doctor_profile.degree || "",
        years_of_experience: doctor.doctor_profile.years_of_experience || 0,
        country: doctor.doctor_profile.country || "",
        current_hospital: doctor.doctor_profile.current_hospital || "",
        bio: doctor.doctor_profile.bio || "",
        license_document: doctor.doctor_profile.license_document || "",
      });
    }
    setIsVerifyModalOpen(true);
  };

  // Handle input changes for verify modal
  const handleVerifyInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setVerifyData((prev) => ({
      ...prev,
      [name]: name === 'years_of_experience' ? parseInt(value) || 0 : value,
    }));
  };

  // Handle verify doctor
  const handleVerifyDoctor = async () => {
    if (!selectedDoctor) return;
    
    try {
      await verifyDoctor({
        id: selectedDoctor.id,
        data: verifyData,
      }).unwrap();
      
      Swal.fire({
        title: 'Success!',
        text: 'Doctor verified successfully.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
      
      setIsVerifyModalOpen(false);
      setSelectedDoctor(null);
      setVerifyData({
        national_id: "",
        medical_license_number: "",
        mdcn_number: "",
        specialization: "",
        degree: "",
        years_of_experience: 0,
        country: "",
        current_hospital: "",
        bio: "",
        license_document: "",
      });
      refetch();
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: 'Failed to verify doctor.',
        icon: 'error',
      });
    }
  };

  // Handle delete with confirmation
  const handleDelete = (id: string, name: string) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete doctor "${name}". This action cannot be undone!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      customClass: {
        confirmButton: 'bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded',
        cancelButton: 'bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded mr-2'
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteUser(id).unwrap();
          
          Swal.fire(
            'Deleted!',
            `Doctor "${name}" has been deleted.`,
            'success'
          );
          refetch();
        } catch (error) {
          Swal.fire(
            'Error!',
            'Failed to delete doctor.',
            'error'
          );
        }
      }
    });
  };

  // Handle suspend (toggle status) with confirmation
  const handleToggleStatus = (id: string, user: AdminUser) => {
    const isSuspending = user.is_active;
    const actionText = isSuspending ? "suspend" : "activate";
    const confirmText = isSuspending ? "Suspend" : "Activate";
    const confirmColor = isSuspending ? "#f97316" : "#10b981";

    Swal.fire({
      title: `Are you sure?`,
      text: `You are about to ${actionText} doctor "${user.full_name}".`,
      icon: isSuspending ? 'warning' : 'info',
      showCancelButton: true,
      confirmButtonColor: confirmColor,
      cancelButtonColor: '#3085d6',
      confirmButtonText: `${confirmText}`,
      cancelButtonText: 'Cancel',
      customClass: {
        confirmButton: `px-4 py-2 rounded text-white ${isSuspending ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-500 hover:bg-green-600'}`,
        cancelButton: 'bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded mr-2'
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await toggleStatus({ id, is_active: !user.is_active }).unwrap();
          
          Swal.fire(
            `${isSuspending ? 'Suspended' : 'Activated'}!`,
            `Doctor "${user.full_name}" has been ${isSuspending ? 'suspended' : 'activated'}.`,
            'success'
          );
          refetch();
        } catch (error) {
          Swal.fire(
            'Error!',
            `Failed to ${actionText} doctor.`,
            'error'
          );
        }
      }
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      role: 'DOCTOR',
      is_active: '',
      doctor_verified: '',
      search: '',
    });
    setIsFilterModalOpen(false);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  // Get user initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Count statistics
  const totalDoctors = users.length;
  const activeDoctors = users.filter(u => u.is_active).length;
  const verifiedDoctors = users.filter(u => u.doctor_profile?.is_verified).length;
  const pendingDoctors = users.filter(u => !u.doctor_profile?.is_verified).length;

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto md:p-6">
        <DashboardHeader />
        <div className="p-6 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-teal-500 text-white border-0">
              <CardHeader className="pb-2">
                <div className="text-sm opacity-90">Total Doctors</div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{totalDoctors}</div>
              </CardContent>
            </Card>

            <Card className="bg-blue-600 text-white border-0">
              <CardHeader className="pb-2">
                <div className="text-sm opacity-90">Active</div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{activeDoctors}</div>
              </CardContent>
            </Card>

            <Card className="bg-green-600 text-white border-0">
              <CardHeader className="pb-2">
                <div className="text-sm opacity-90">Verified</div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{verifiedDoctors}</div>
              </CardContent>
            </Card>

            <Card className="bg-orange-500 text-white border-0">
              <CardHeader className="pb-2">
                <div className="text-sm opacity-90">Pending</div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{pendingDoctors}</div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search doctors..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="pl-10"
              />
              {filters.search && (
                <button
                  onClick={() => setFilters(prev => ({ ...prev, search: '' }))}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => setIsFilterModalOpen(true)}
                className="gap-2"
              >
                <Filter className="h-4 w-4" />
                Filters
                {(filters.is_active || filters.doctor_verified) && (
                  <Badge variant="secondary" className="ml-1">Active</Badge>
                )}
              </Button>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
            </div>
          )}

          {/* Error State */}
          {isError && (
            <div className="text-center py-12">
              <p className="text-red-500 mb-4">Failed to load doctors</p>
              <Button onClick={() => refetch()} variant="outline">
                Try Again
              </Button>
            </div>
          )}

          {/* Doctors Table */}
          {!isLoading && !isError && (
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Specialization</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Verification</TableHead>
                      <TableHead>Experience</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                          No doctors found
                        </TableCell>
                      </TableRow>
                    ) : (
                      users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback className="bg-blue-100 text-blue-600">
                                  {getInitials(user.full_name)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{user.full_name}</div>
                                {user.doctor_profile?.degree && (
                                  <div className="text-sm text-muted-foreground">
                                    {user.doctor_profile.degree}
                                  </div>
                                )}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            {user.doctor_profile?.specialization || 'Not specified'}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={user.is_active ? "default" : "destructive"}
                              className={user.is_active ? "bg-green-100 text-green-800" : ""}
                            >
                              {user.is_active ? 'Active' : 'Inactive'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {user.doctor_profile ? (
                              <Badge
                                variant={user.doctor_profile.is_verified ? "default" : "secondary"}
                                className={user.doctor_profile.is_verified ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}
                              >
                                {user.doctor_profile.is_verified ? 'Verified' : 'Not Verified'}
                              </Badge>
                            ) : (
                              <Badge variant="secondary" className="bg-gray-100 text-gray-800">
                                No Profile
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            {user.doctor_profile?.years_of_experience ? 
                              `${user.doctor_profile.years_of_experience} years` : 
                              'N/A'
                            }
                          </TableCell>
                          <TableCell>{formatDate(user.date_joined)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              {!user.doctor_profile?.is_verified && (
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => handleVerifyClick(user)}
                                  disabled={isVerifying}
                                  className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                  title="Verify Doctor"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                              )}
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={() => handleToggleStatus(user.id, user)}
                                disabled={isToggling}
                                className={user.is_active ? "text-orange-600" : "text-green-600"}
                                title={user.is_active ? "Suspend" : "Activate"}
                              >
                                {user.is_active ? <Ban className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                onClick={() => handleDelete(user.id, user.full_name)}
                                disabled={isDeleting}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Filter Modal */}
      <Dialog open={isFilterModalOpen} onOpenChange={setIsFilterModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Filter Doctors</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={filters.is_active}
                onValueChange={(value) => setFilters(prev => ({ ...prev, is_active: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Status</SelectItem>
                  <SelectItem value="true">Active</SelectItem>
                  <SelectItem value="false">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Verification Status</Label>
              <Select
                value={filters.doctor_verified}
                onValueChange={(value) => setFilters(prev => ({ ...prev, doctor_verified: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All</SelectItem>
                  <SelectItem value="true">Verified</SelectItem>
                  <SelectItem value="false">Not Verified</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="flex justify-between sm:justify-between">
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
            <Button onClick={() => setIsFilterModalOpen(false)}>
              Apply Filters
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Verify Doctor Modal */}
      <Dialog open={isVerifyModalOpen} onOpenChange={setIsVerifyModalOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Verify Doctor License</DialogTitle>
            <DialogDescription>
              {selectedDoctor && `Verify license for ${selectedDoctor.full_name}`}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="national_id">National ID</Label>
                <Input
                  id="national_id"
                  name="national_id"
                  value={verifyData.national_id}
                  onChange={handleVerifyInputChange}
                  placeholder="Enter national ID"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medical_license_number">Medical License Number</Label>
                <Input
                  id="medical_license_number"
                  name="medical_license_number"
                  value={verifyData.medical_license_number}
                  onChange={handleVerifyInputChange}
                  placeholder="Enter medical license number"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="mdcn_number">MDCN Number</Label>
                <Input
                  id="mdcn_number"
                  name="mdcn_number"
                  value={verifyData.mdcn_number}
                  onChange={handleVerifyInputChange}
                  placeholder="Enter MDCN number"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Input
                  id="specialization"
                  name="specialization"
                  value={verifyData.specialization}
                  onChange={handleVerifyInputChange}
                  placeholder="Enter specialization"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="degree">Degree</Label>
                <Input
                  id="degree"
                  name="degree"
                  value={verifyData.degree}
                  onChange={handleVerifyInputChange}
                  placeholder="Enter degree"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="years_of_experience">Years of Experience</Label>
                <Input
                  id="years_of_experience"
                  name="years_of_experience"
                  type="number"
                  value={verifyData.years_of_experience}
                  onChange={handleVerifyInputChange}
                  placeholder="Enter years of experience"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  name="country"
                  value={verifyData.country}
                  onChange={handleVerifyInputChange}
                  placeholder="Enter country"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="current_hospital">Current Hospital</Label>
                <Input
                  id="current_hospital"
                  name="current_hospital"
                  value={verifyData.current_hospital}
                  onChange={handleVerifyInputChange}
                  placeholder="Enter current hospital"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                name="bio"
                value={verifyData.bio}
                onChange={handleVerifyInputChange}
                placeholder="Enter bio"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="license_document">License Document URL</Label>
              <Input
                id="license_document"
                name="license_document"
                value={verifyData.license_document}
                onChange={handleVerifyInputChange}
                placeholder="Enter license document URL"
              />
              {verifyData.license_document && (
                <a 
                  href={verifyData.license_document} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 hover:underline mt-1 inline-block"
                >
                  View License Document
                </a>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsVerifyModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleVerifyDoctor} 
              className="bg-green-600 text-white hover:bg-green-700"
              disabled={isVerifying}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify Doctor'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
