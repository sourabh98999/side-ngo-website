import React, { useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { useProducts, useCategories, useCreateProduct, useUpdateProduct, useDeleteProduct, useCreateCategory } from '@/hooks/use-products';
import { Plus, Trash2, FolderPlus, Pencil, X } from 'lucide-react';

const EMPTY_PROD = { name: '', price: 0, description: '', imageUrl: '', categoryId: undefined as number | undefined, inStock: true };

export default function AdminProducts() {
  const { data: products, isLoading: prodLoad } = useProducts();
  const { data: categories } = useCategories();

  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const createCategory = useCreateCategory();

  const [prodMode, setProdMode] = useState<'create' | 'edit' | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [prodData, setProdData] = useState(EMPTY_PROD);

  const [isCatForm, setIsCatForm] = useState(false);
  const [catData, setCatData] = useState({ name: '', description: '' });

  function openCreate() {
    setProdData(EMPTY_PROD);
    setEditingId(null);
    setProdMode('create');
    setIsCatForm(false);
  }

  function openEdit(prod: any) {
    setProdData({
      name: prod.name,
      price: Number(prod.price),
      description: prod.description,
      imageUrl: prod.imageUrl || '',
      categoryId: prod.categoryId || undefined,
      inStock: prod.inStock,
    });
    setEditingId(prod.id);
    setProdMode('edit');
    setIsCatForm(false);
  }

  function closeForm() {
    setProdMode(null);
    setEditingId(null);
    setProdData(EMPTY_PROD);
  }

  async function handleProdSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (prodMode === 'edit' && editingId !== null) {
      await updateProduct.mutateAsync({ id: editingId, data: prodData });
    } else {
      await createProduct.mutateAsync(prodData);
    }
    closeForm();
  }

  async function handleCatSubmit(e: React.FormEvent) {
    e.preventDefault();
    await createCategory.mutateAsync(catData);
    setIsCatForm(false);
    setCatData({ name: '', description: '' });
  }

  const isPending = createProduct.isPending || updateProduct.isPending;

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Products & Categories</h1>
        <div className="flex gap-2">
          <button onClick={() => { setIsCatForm(true); closeForm(); }} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
            <FolderPlus className="w-4 h-4" /> Category
          </button>
          <button onClick={openCreate} className="bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-800">
            <Plus className="w-4 h-4" /> Product
          </button>
        </div>
      </div>

      {isCatForm && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">Add Category</h2>
            <button onClick={() => setIsCatForm(false)}><X className="w-5 h-5 text-gray-400" /></button>
          </div>
          <form onSubmit={handleCatSubmit} className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Name</label>
              <input required className="w-full border rounded-md p-2" value={catData.name} onChange={e => setCatData({ ...catData, name: e.target.value })} />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Description</label>
              <input className="w-full border rounded-md p-2" value={catData.description} onChange={e => setCatData({ ...catData, description: e.target.value })} />
            </div>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-md h-[42px]">Save</button>
            <button type="button" onClick={() => setIsCatForm(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md h-[42px]">Cancel</button>
          </form>
        </div>
      )}

      {prodMode !== null && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">{prodMode === 'edit' ? 'Edit Product' : 'Add Product'}</h2>
            <button onClick={closeForm}><X className="w-5 h-5 text-gray-400" /></button>
          </div>
          <form onSubmit={handleProdSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name *</label>
              <input required className="w-full border rounded-md p-2" value={prodData.name} onChange={e => setProdData({ ...prodData, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Price (₹) *</label>
              <input type="number" step="0.01" required className="w-full border rounded-md p-2" value={prodData.price || ''} onChange={e => setProdData({ ...prodData, price: parseFloat(e.target.value) })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select className="w-full border rounded-md p-2" value={prodData.categoryId || ''} onChange={e => setProdData({ ...prodData, categoryId: e.target.value ? parseInt(e.target.value) : undefined })}>
                <option value="">Select category...</option>
                {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={prodData.inStock} onChange={e => setProdData({ ...prodData, inStock: e.target.checked })} className="w-5 h-5 rounded" />
                <span className="font-medium">In Stock</span>
              </label>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Image URL</label>
              <input className="w-full border rounded-md p-2" placeholder="https://..." value={prodData.imageUrl} onChange={e => setProdData({ ...prodData, imageUrl: e.target.value })} />
              {prodData.imageUrl && (
                <img src={prodData.imageUrl} className="mt-2 h-16 w-16 object-cover rounded border" onError={e => (e.currentTarget.style.display = 'none')} />
              )}
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Description *</label>
              <textarea required rows={2} className="w-full border rounded-md p-2" value={prodData.description} onChange={e => setProdData({ ...prodData, description: e.target.value })} />
            </div>
            <div className="col-span-2 flex justify-end gap-2 mt-2">
              <button type="button" onClick={closeForm} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Cancel</button>
              <button type="submit" disabled={isPending} className="px-4 py-2 bg-primary text-white rounded-md">
                {isPending ? 'Saving...' : prodMode === 'edit' ? 'Update Product' : 'Save Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 font-medium text-gray-500">Product</th>
              <th className="p-4 font-medium text-gray-500">Category</th>
              <th className="p-4 font-medium text-gray-500">Price</th>
              <th className="p-4 font-medium text-gray-500">Status</th>
              <th className="p-4 font-medium text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {prodLoad ? (
              <tr><td colSpan={5} className="p-4 text-center text-gray-400">Loading...</td></tr>
            ) : products?.length === 0 ? (
              <tr><td colSpan={5} className="p-8 text-center text-gray-400">No products yet. Add your first product.</td></tr>
            ) : products?.map(prod => (
              <tr key={prod.id} className="hover:bg-gray-50">
                <td className="p-4 font-medium">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded border bg-gray-50 overflow-hidden shrink-0">
                      {prod.imageUrl && <img src={prod.imageUrl} className="w-full h-full object-cover" onError={e => (e.currentTarget.style.display = 'none')} />}
                    </div>
                    {prod.name}
                  </div>
                </td>
                <td className="p-4 text-sm text-gray-600">{prod.categoryName || '—'}</td>
                <td className="p-4 font-medium text-gray-800">₹{Number(prod.price).toLocaleString('en-IN')}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${prod.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {prod.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="p-4 text-right space-x-1">
                  <button onClick={() => openEdit(prod)} className="p-2 text-gray-400 hover:text-blue-600 rounded hover:bg-blue-50">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => { if (confirm('Delete product?')) deleteProduct.mutateAsync(prod.id); }} className="p-2 text-gray-400 hover:text-red-500 rounded hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
