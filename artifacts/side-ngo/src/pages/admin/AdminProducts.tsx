import React, { useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { useProducts, useCategories, useCreateProduct, useDeleteProduct, useCreateCategory } from '@/hooks/use-products';
import { Plus, Trash2, FolderPlus } from 'lucide-react';

export default function AdminProducts() {
  const { data: products, isLoading: prodLoad } = useProducts();
  const { data: categories, isLoading: catLoad } = useCategories();
  
  const createProduct = useCreateProduct();
  const deleteProduct = useDeleteProduct();
  const createCategory = useCreateCategory();
  
  const [isProdForm, setIsProdForm] = useState(false);
  const [isCatForm, setIsCatForm] = useState(false);

  const [prodData, setProdData] = useState({
    name: '', price: 0, description: '', imageUrl: '', categoryId: undefined as number | undefined, inStock: true
  });
  const [catData, setCatData] = useState({ name: '', description: '' });

  const handleProdSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createProduct.mutateAsync(prodData);
    setIsProdForm(false);
    setProdData({ name: '', price: 0, description: '', imageUrl: '', categoryId: undefined, inStock: true });
  };

  const handleCatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createCategory.mutateAsync(catData);
    setIsCatForm(false);
    setCatData({ name: '', description: '' });
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Products & Categories</h1>
        <div className="flex gap-2">
          <button 
            onClick={() => {setIsCatForm(true); setIsProdForm(false)}}
            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50"
          >
            <FolderPlus className="w-4 h-4" /> Category
          </button>
          <button 
            onClick={() => {setIsProdForm(true); setIsCatForm(false)}}
            className="bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-800"
          >
            <Plus className="w-4 h-4" /> Product
          </button>
        </div>
      </div>

      {isCatForm && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <h2 className="text-lg font-bold mb-4">Add Category</h2>
          <form onSubmit={handleCatSubmit} className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Name</label>
              <input required className="w-full border rounded-md p-2" value={catData.name} onChange={e=>setCatData({...catData, name: e.target.value})} />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Description</label>
              <input className="w-full border rounded-md p-2" value={catData.description} onChange={e=>setCatData({...catData, description: e.target.value})} />
            </div>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-md h-[42px]">Save</button>
            <button type="button" onClick={()=>setIsCatForm(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md h-[42px]">Cancel</button>
          </form>
        </div>
      )}

      {isProdForm && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <h2 className="text-lg font-bold mb-4">Add Product</h2>
          <form onSubmit={handleProdSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input required className="w-full border rounded-md p-2" value={prodData.name} onChange={e=>setProdData({...prodData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Price (₹)</label>
              <input type="number" required className="w-full border rounded-md p-2" value={prodData.price || ''} onChange={e=>setProdData({...prodData, price: parseFloat(e.target.value)})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select className="w-full border rounded-md p-2" value={prodData.categoryId || ''} onChange={e=>setProdData({...prodData, categoryId: parseInt(e.target.value)})}>
                <option value="">Select...</option>
                {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={prodData.inStock} onChange={e=>setProdData({...prodData, inStock: e.target.checked})} className="w-5 h-5 rounded text-primary" />
                <span className="font-medium">In Stock</span>
              </label>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Image URL</label>
              <input type="url" className="w-full border rounded-md p-2" value={prodData.imageUrl} onChange={e=>setProdData({...prodData, imageUrl: e.target.value})} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea required rows={2} className="w-full border rounded-md p-2" value={prodData.description} onChange={e=>setProdData({...prodData, description: e.target.value})} />
            </div>
            <div className="col-span-2 flex justify-end gap-2 mt-2">
              <button type="button" onClick={()=>setIsProdForm(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Cancel</button>
              <button type="submit" disabled={createProduct.isPending} className="px-4 py-2 bg-primary text-white rounded-md">Save Product</button>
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
            {prodLoad ? <tr><td colSpan={5} className="p-4 text-center">Loading...</td></tr> : 
             products?.map(prod => (
              <tr key={prod.id} className="hover:bg-gray-50">
                <td className="p-4 font-medium flex items-center gap-3">
                  <div className="w-10 h-10 rounded border bg-gray-50 overflow-hidden">
                    {prod.imageUrl && <img src={prod.imageUrl} className="w-full h-full object-cover" />}
                  </div>
                  {prod.name}
                </td>
                <td className="p-4 text-sm text-gray-600">{prod.categoryName || '-'}</td>
                <td className="p-4 font-medium text-gray-800">₹{prod.price}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${prod.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {prod.inStock ? 'Instock' : 'Out'}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => {if(confirm('Delete product?')) deleteProduct.mutateAsync(prod.id)}} className="p-2 text-gray-400 hover:text-red-500">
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
