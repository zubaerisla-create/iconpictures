'use client';

import { useState, useEffect } from 'react';
import { Pencil, Trash2, Plus, X } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/Button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

interface Product {
  id: number;
  name: string;
  stock: number;
  description: string;
  price: number;
  image: string; // base64 or URL
}

import DashboardHeader from "../overview/DashboardHeader";

export default function PaymentMonitoringPage() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: 'Squats',
      stock: 100,
      description: 'Real-time posture correction wearable',
      price: 50,
      image: '/mymedpal-1.png',
    },
    {
      id: 2,
      name: 'Deadlifts',
      stock: 50,
      description: 'Blind Spot Alert System for lifting',
      price: 60,
      image: '/mymedpal-2.png',
    },
    {
      id: 3,
      name: 'Squats',
      stock: 500,
      description: 'Mobile App Integration Kit',
      price: 90,
      image: '/mymedpal-3.png',
    },
    {
      id: 4,
      name: 'Squats',
      stock: 400,
      description: 'Night Mode Optimization Device',
      price: 20,
      image: '/mymedpal-4.png',
    },
    {
      id: 5,
      name: 'Squats',
      stock: 65,
      description: 'A compact AI-powered fitness tracker',
      price: 100,
      image: '/mymedpal-5.png',
    },
    {
      id: 6,
      name: 'Squats',
      stock: 85,
      description: 'This Smart Overtaking Assist Device enhances...',
      price: 20,
      image: '/mymedpal-6.png',
    },
    {
      id: 7,
      name: 'Squats',
      stock: 90,
      description: 'Assist Device enhances safety with real-time alerts',
      price: 90,
      image: '/mymedpal-1.png',
    },
  ]);

  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    stock: '',
    description: '',
    price: '',
    image: '',
  });

  // Load product data into form when editing
  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        stock: editingProduct.stock.toString(),
        description: editingProduct.description,
        price: editingProduct.price.toString(),
        image: editingProduct.image,
      });
    }
  }, [editingProduct]);

  const resetForm = () => {
    setFormData({
      name: '',
      stock: '',
      description: '',
      price: '',
      image: '',
    });
    setEditingProduct(null);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      name: formData.name || 'Squats',
      stock: Number(formData.stock) || 0,
      description: formData.description,
      price: Number(formData.price) || 0,
      image: formData.image || '/placeholder-new.png',
    };
    setProducts([...products, newProduct]);
    setOpenAddModal(false);
    resetForm();
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updatedProducts = products.map(product =>
      product.id === editingProduct.id
        ? {
            ...product,
            name: formData.name || product.name,
            stock: Number(formData.stock) || product.stock,
            description: formData.description || product.description,
            price: Number(formData.price) || product.price,
            image: formData.image || product.image,
          }
        : product
    );

    setProducts(updatedProducts);
    setOpenEditModal(false);
    resetForm();
  };

  const handleDelete = () => {
    if (!productToDelete) return;
    
    const updatedProducts = products.filter(product => product.id !== productToDelete.id);
    setProducts(updatedProducts);
    setOpenDeleteModal(false);
    setProductToDelete(null);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const openEditDialog = (product: Product) => {
    setEditingProduct(product);
    setOpenEditModal(true);
  };

  const openDeleteDialog = (product: Product) => {
    setProductToDelete(product);
    setOpenDeleteModal(true);
  };

  return (
    <>
      <div className="min-h-screen bg-white">
        <div className="container mx-auto p-4 md:p-6">
          <DashboardHeader />

          <div className="container mx-auto py-10">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-2xl">Available Products</CardTitle>
                <Dialog open={openAddModal} onOpenChange={setOpenAddModal}>
                  <DialogTrigger asChild>
                    <Button onClick={resetForm} className='bg-white text-black border border-black rounded-[5px] font-bold hover:bg-[#fffcfc] cursor-pointer' >
                      <Plus className="mr-2 h-4 w-4 " />
                      Add Product
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Add Product</DialogTitle>
                      <DialogClose className="absolute right-4 top-4" onClick={resetForm}>
                        <X className="h-4 w-4" />
                      </DialogClose>
                    </DialogHeader>
                    <form onSubmit={handleAddSubmit} className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Product Name</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="e.g. Squats"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="stock">Stock</Label>
                          <Input
                            id="stock"
                            type="number"
                            value={formData.stock}
                            onChange={(e) =>
                              setFormData({ ...formData, stock: e.target.value })
                            }
                            placeholder="100"
                            required
                            min="0"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              description: e.target.value,
                            })
                          }
                          placeholder="Enter product description..."
                          rows={4}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                          <Label>Product Image</Label>
                          <div className="grid grid-cols-3 gap-2">
                            {[1, 2, 3].map((i) => (
                              <div
                                key={i}
                                className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-100"
                              >
                                {formData.image && i === 1 ? (
                                  <img
                                    src={formData.image}
                                    alt="Preview"
                                    className="w-full h-full object-cover rounded-lg"
                                  />
                                ) : (
                                  <span className="text-gray-400 text-sm">
                                    Placeholder
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageChange}
                              className="hidden"
                              id="image-upload-add"
                            />
                            <label
                              htmlFor="image-upload-add"
                              className="cursor-pointer"
                            >
                              <p className="text-sm text-gray-500">
                                Drag file here or click to browse
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                Supports: JPG, PNG (Max size: 10MB)
                              </p>
                              <Button
                                type="button"
                                variant="secondary"
                                className="mt-4 bg-orange-400 hover:bg-orange-600 text-white"
                                onClick={() =>
                                  document.getElementById('image-upload-add')?.click()
                                }
                              >
                                Select file
                              </Button>
                            </label>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="price">Product Price</Label>
                          <Input
                            id="price"
                            type="number"
                            value={formData.price}
                            onChange={(e) =>
                              setFormData({ ...formData, price: e.target.value })
                            }
                            placeholder="50"
                            className="text-lg"
                            required
                            min="0"
                            step="0.01"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => {
                          setOpenAddModal(false);
                          resetForm();
                        }}>
                          Cancel
                        </Button>
                        <Button type="submit" className='bg-orange-400 text-white hover:bg-orange-600' >Add Product</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product Name</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Product Details</TableHead>
                      <TableHead>Primary Image</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>
                          <Badge variant={product.stock > 100 ? 'default' : 'secondary'}>
                            {product.stock}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {product.description}
                        </TableCell>
                        <TableCell>
                          <div className="w-16 h-16 rounded-lg overflow-hidden border">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="font-semibold">
                          ${product.price}
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          {/* Edit Dialog */}
                          <Dialog open={openEditModal && editingProduct?.id === product.id} onOpenChange={(open) => {
                            if (!open) {
                              setOpenEditModal(false);
                              resetForm();
                            }
                          }}>
                            <DialogTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => openEditDialog(product)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Edit Product</DialogTitle>
                                <DialogClose className="absolute right-4 top-4" onClick={resetForm}>
                                  <X className="h-4 w-4" />
                                </DialogClose>
                              </DialogHeader>
                              {editingProduct && (
                                <form onSubmit={handleEditSubmit} className="space-y-6">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-name">Product Name</Label>
                                      <Input
                                        id="edit-name"
                                        value={formData.name}
                                        onChange={(e) =>
                                          setFormData({ ...formData, name: e.target.value })
                                        }
                                        placeholder="e.g. Squats"
                                        required
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <Label htmlFor="edit-stock">Stock</Label>
                                      <Input
                                        id="edit-stock"
                                        type="number"
                                        value={formData.stock}
                                        onChange={(e) =>
                                          setFormData({ ...formData, stock: e.target.value })
                                        }
                                        placeholder="100"
                                        required
                                        min="0"
                                      />
                                    </div>
                                  </div>

                                  <div className="space-y-2">
                                    <Label htmlFor="edit-description">Description</Label>
                                    <Textarea
                                      id="edit-description"
                                      value={formData.description}
                                      onChange={(e) =>
                                        setFormData({
                                          ...formData,
                                          description: e.target.value,
                                        })
                                      }
                                      placeholder="Enter product description..."
                                      rows={4}
                                      required
                                    />
                                  </div>

                                  <div className="grid grid-cols-1 gap-4">
                                    <div className="space-y-2">
                                      <Label>Product Image</Label>
                                      <div className="grid grid-cols-3 gap-2">
                                        {[1, 2, 3].map((i) => (
                                          <div
                                            key={i}
                                            className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-100"
                                          >
                                            {formData.image && i === 1 ? (
                                              <img
                                                src={formData.image}
                                                alt="Preview"
                                                className="w-full h-full object-cover rounded-lg"
                                              />
                                            ) : (
                                              <span className="text-gray-400 text-sm">
                                                Placeholder
                                              </span>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                      <div className="mt-4 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                        <input
                                          type="file"
                                          accept="image/*"
                                          onChange={handleImageChange}
                                          className="hidden"
                                          id="image-upload-edit"
                                        />
                                        <label
                                          htmlFor="image-upload-edit"
                                          className="cursor-pointer"
                                        >
                                          <p className="text-sm text-gray-500">
                                            Drag file here or click to browse
                                          </p>
                                          <p className="text-xs text-gray-400 mt-1">
                                            Supports: JPG, PNG (Max size: 10MB)
                                          </p>
                                          <Button
                                            type="button"
                                            variant="secondary"
                                            className="mt-4 text-white bg-orange-400 hover:bg-orange-600"
                                            onClick={() =>
                                              document.getElementById('image-upload-edit')?.click()
                                            }
                                          >
                                            Select file
                                          </Button>
                                        </label>
                                      </div>
                                    </div>

                                    <div className="space-y-2">
                                      <Label htmlFor="edit-price">Product Price</Label>
                                      <Input
                                        id="edit-price"
                                        type="number"
                                        value={formData.price}
                                        onChange={(e) =>
                                          setFormData({ ...formData, price: e.target.value })
                                        }
                                        placeholder="50"
                                        className="text-lg"
                                        required
                                        min="0"
                                        step="0.01"
                                      />
                                    </div>
                                  </div>

                                  <div className="flex justify-end gap-2">
                                    <Button type="button" variant="outline" onClick={() => {
                                      setOpenEditModal(false);
                                      resetForm();
                                    }}>
                                      Cancel
                                    </Button>
                                    <Button type="submit" className='bg-orange-400 hover:bg-orange-600' >Update Product</Button>
                                  </div>
                                </form>
                              )}
                            </DialogContent>
                          </Dialog>

                          {/* Delete Confirmation Dialog */}
                          <Dialog open={openDeleteModal && productToDelete?.id === product.id} onOpenChange={setOpenDeleteModal}>
                            <DialogTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="text-red-600"
                                onClick={() => openDeleteDialog(product)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                              <DialogHeader>
                                <DialogTitle className="text-destructive">Delete Product</DialogTitle>
                              </DialogHeader>
                              {productToDelete && (
                                <div className="space-y-4">
                                  <p className="text-gray-600">
                                    Are you sure you want to delete <span className="font-semibold">"{productToDelete.name}"</span>? This action cannot be undone.
                                  </p>
                                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden border">
                                      <img
                                        src={productToDelete.image}
                                        alt={productToDelete.name}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <div>
                                      <p className="font-medium">{productToDelete.name}</p>
                                      <p className="text-sm text-gray-500">Stock: {productToDelete.stock}</p>
                                      <p className="text-sm text-gray-500">Price: ${productToDelete.price}</p>
                                    </div>
                                  </div>
                                  <div className="flex justify-end gap-3 pt-4">
                                    <Button 
                                      type="button" 
                                      variant="outline" 
                                      onClick={() => {
                                        setOpenDeleteModal(false);
                                        setProductToDelete(null);
                                      }}
                                    >
                                      Cancel
                                    </Button>
                                    <Button 
                                      type="button" 
                                      variant="destructive"
                                      onClick={handleDelete}
                                    >
                                      Delete Product
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
