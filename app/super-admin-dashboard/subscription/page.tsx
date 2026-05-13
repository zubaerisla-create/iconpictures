"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Plus, X } from "lucide-react";
import DashboardHeader from "../overview/DashboardHeader";
import Swal from "sweetalert2";

type Package = {
  id: number;
  name: string;
  price: string;
  features: string[];
};

const initialPackages: Package[] = [
  { id: 1, name: "Pay-As-You-GO", price: "130", features: ["1 consult"] },
  { id: 2, name: "Basic", price: "350.28", features: ["3 consult/month", "GPS only", "Text/Audio/Video"] },
  { id: 3, name: "Family", price: "720.28", features: ["Shared consults", "Up to 4 Members", "All modes"] },
  { id: 4, name: "Premium", price: "600.28", features: ["Unlimited Consultations", "Specialists", "Priority"] },
];

export default function PaymentMonitoringPage() {
  const [packages, setPackages] = useState<Package[]>(initialPackages);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    features: [] as string[],
    currentFeature: "",
  });

  const openModal = (pkg?: Package) => {
    if (pkg) {
      setEditingPackage(pkg);
      setFormData({
        name: pkg.name.replace(/^\d+\.\s*/, ""), // Remove numbering like "3. Family"
        price: pkg.price.replace("$", ""),
        features: [...pkg.features],
        currentFeature: "",
      });
    } else {
      setEditingPackage(null);
      setFormData({ name: "", price: "", features: [], currentFeature: "" });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPackage(null);
  };

  const addFeature = () => {
    if (formData.currentFeature.trim()) {
      setFormData({
        ...formData,
        features: [...formData.features, formData.currentFeature.trim()],
        currentFeature: "",
      });
    }
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    });
  };

  const handleSave = () => {
    if (!formData.name || !formData.price) return;

    const newPackage: Package = {
      id: editingPackage?.id || Date.now(),
      name: formData.name,
      price: formData.price + "$",
      features: formData.features,
    };

    if (editingPackage) {
      setPackages(packages.map((p) => (p.id === editingPackage.id ? newPackage : p)));
    } else {
      setPackages([...packages, newPackage]);
    }

    closeModal();
  };

  const handleDelete = async (id: number) => {
    const packageToDelete = packages.find(p => p.id === id);
    
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `You are about to delete "${packageToDelete?.name}" package. This action cannot be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      reverseButtons: true,
      customClass: {
        confirmButton: "bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md",
        cancelButton: "bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md mr-2"
      }
    });

    if (result.isConfirmed) {
      setPackages(packages.filter((p) => p.id !== id));
      Swal.fire({
        title: "Deleted!",
        text: `"${packageToDelete?.name}" package has been deleted.`,
        icon: "success",
        confirmButtonColor: "#3085d6",
        timer: 1500
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto  p-3 sm:p-4 md:p-6">
        <DashboardHeader />

        <div className="p-4 sm:p-6 md:p-8 mt-6">
          <Card className="max-w-10xl mx-auto">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h1 className="text-xl sm:text-2xl font-bold">Manage Subscription</h1>
              <Button
                onClick={() => openModal()}
                className="bg-orange-500 hover:bg-orange-600 text-white w-full cursor-pointer sm:w-auto"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Package
              </Button>
            </CardHeader>

{/* divider */}
<hr className="border-t border-gray-300" />


            <CardContent className="p-0 sm:p-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="whitespace-nowrap">Package Name</TableHead>
                      <TableHead className="whitespace-nowrap">Price</TableHead>
                      <TableHead className="whitespace-nowrap">Features</TableHead>
                      <TableHead className="text-right whitespace-nowrap">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {packages.map((pkg, index) => (
                      <TableRow key={pkg.id}>
                        <TableCell className="font-medium whitespace-nowrap">
                          {index + 1}. {pkg.name}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {pkg.price}
                          {pkg.price.includes(".") && <span className="text-xs sm:text-sm text-muted-foreground">/mo</span>}
                        </TableCell>
                        <TableCell>
                          <ul className="list-disc list-inside space-y-1 text-sm">
                            {pkg.features.map((feature, i) => (
                              <li key={i}>{feature}</li>
                            ))}
                          </ul>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1 sm:gap-2">
                        <div className="border border-black rounded-[5px]" >
                              <Button
                              onClick={() => openModal(pkg)}
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 sm:h-10 sm:w-10 "
                            >
                              <Pencil className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                        </div>
                           <div className="border border-black rounded-[5px]" >
                             <Button
                              onClick={() => handleDelete(pkg.id)}
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 sm:h-10 sm:w-10 text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                            </Button>
                           </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal for Add/Edit Package */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingPackage ? "Edit Package" : "Add New Package"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-5 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Package Name</label>
                <Input
                  placeholder="Family"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Price</label>
                <Input
                  placeholder="900"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Features</label>
              <div className="space-y-3">
                {formData.features.map((feature, index) => (
                  <Badge key={index} variant="secondary" className="mr-2 py-2 px-4 text-sm">
                    {feature}
                    <button
                      onClick={() => removeFeature(index)}
                      className="ml-3 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-2 mt-4">
                <Input
                  placeholder="Add feature..."
                  value={formData.currentFeature}
                  onChange={(e) => setFormData({ ...formData, currentFeature: e.target.value })}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                />
                <Button
                  onClick={addFeature}
                  variant="outline"
                  className="text-orange-600 border-orange-600 hover:bg-orange-50"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Features
                </Button>
              </div>
            </div>
          </div>

          <DialogFooter className="flex gap-2 sm:justify-between">
            <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-50" onClick={closeModal}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
