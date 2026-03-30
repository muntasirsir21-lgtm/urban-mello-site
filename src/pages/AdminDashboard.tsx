import React, { useEffect, useState } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { Plus, Edit2, Trash2, X, Save } from 'lucide-react';

export const AdminDashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);
  const [prosInput, setProsInput] = useState('');
  const [consInput, setConsInput] = useState('');
  const [imagesInput, setImagesInput] = useState<string[]>(['']);
  const [videoUrlInput, setVideoUrlInput] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
      setProducts(productsData);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteDoc(doc(db, 'products', id));
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProduct) return;

    try {
      const productData = {
        title: currentProduct.title || '',
        description: currentProduct.description || '',
        images: imagesInput.filter(Boolean),
        videoUrl: videoUrlInput || null,
        // Keep imageUrl for backward compatibility
        imageUrl: imagesInput.filter(Boolean)[0] || '',
        affiliateUrl: currentProduct.affiliateUrl || '',
        price: Number(currentProduct.price) || 0,
        rating: Number(currentProduct.rating) || 5,
        category: currentProduct.category || 'Home Decor',
        isBestOverall: currentProduct.isBestOverall || false,
        pros: prosInput.split(',').map(s => s.trim()).filter(Boolean),
        cons: consInput.split(',').map(s => s.trim()).filter(Boolean),
      };

      if (currentProduct.id) {
        await updateDoc(doc(db, 'products', currentProduct.id), productData);
      } else {
        await addDoc(collection(db, 'products'), {
          ...productData,
          createdAt: serverTimestamp()
        });
      }

      setIsEditing(false);
      setCurrentProduct(null);
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product. Check console.");
    }
  };

  const openEditor = (product?: Product) => {
    if (product) {
      setCurrentProduct(product);
      setProsInput(product.pros?.join(', ') || '');
      setConsInput(product.cons?.join(', ') || '');
      setImagesInput(product.images?.length ? product.images : [product.imageUrl || '']);
      setVideoUrlInput(product.videoUrl || '');
    } else {
      setCurrentProduct({ rating: 5, isBestOverall: false, category: 'Home Decor' });
      setProsInput('');
      setConsInput('');
      setImagesInput(['']);
      setVideoUrlInput('');
    }
    setIsEditing(true);
  };

  const addImageField = () => {
    if (imagesInput.length < 5) {
      setImagesInput([...imagesInput, '']);
    }
  };

  const removeImageField = (index: number) => {
    if (imagesInput.length > 1) {
      setImagesInput(imagesInput.filter((_, i) => i !== index));
    }
  };

  const updateImageInput = (index: number, value: string) => {
    const newImages = [...imagesInput];
    newImages[index] = value;
    setImagesInput(newImages);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-serif font-bold text-zinc-900 dark:text-zinc-50">Dashboard</h1>
          <button
            onClick={() => openEditor()}
            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus className="w-5 h-5" /> Add Product
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        ) : (
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-sm uppercase tracking-wider">
                    <th className="p-4 font-medium">Product</th>
                    <th className="p-4 font-medium">Category</th>
                    <th className="p-4 font-medium">Price</th>
                    <th className="p-4 font-medium">Best Overall</th>
                    <th className="p-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                      <td className="p-4 flex items-center gap-4">
                        <img src={product.imageUrl} alt={product.title} className="w-12 h-12 rounded object-cover" referrerPolicy="no-referrer" />
                        <span className="font-medium text-zinc-900 dark:text-zinc-50 line-clamp-1">{product.title}</span>
                      </td>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400">{product.category}</td>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400">${product.price}</td>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400">
                        {product.isBestOverall ? <span className="text-amber-600 dark:text-amber-500 font-bold">Yes</span> : 'No'}
                      </td>
                      <td className="p-4 flex justify-end gap-2">
                        <button onClick={() => openEditor(product)} className="p-2 text-zinc-500 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button onClick={() => handleDelete(product.id)} className="p-2 text-zinc-500 hover:text-rose-600 dark:hover:text-rose-500 transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-zinc-500 dark:text-zinc-400">
                        No products found. Add your first product!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl w-full max-w-3xl my-8 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-800">
              <h2 className="text-2xl font-serif font-bold text-zinc-900 dark:text-zinc-50">
                {currentProduct?.id ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setIsEditing(false)} className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-50">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Title</label>
                    <input required type="text" value={currentProduct?.title || ''} onChange={e => setCurrentProduct({...currentProduct, title: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Images</label>
                    {imagesInput.map((img, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <input required type="url" value={img} onChange={e => updateImageInput(index, e.target.value)} className="flex-1 px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" placeholder="Image URL" />
                        {imagesInput.length > 1 && (
                          <button type="button" onClick={() => removeImageField(index)} className="p-2 text-rose-500 hover:text-rose-700"><X className="w-5 h-5" /></button>
                        )}
                      </div>
                    ))}
                    {imagesInput.length < 5 && (
                      <button type="button" onClick={addImageField} className="text-sm text-amber-600 hover:text-amber-700 font-medium">+ Add Image</button>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Video URL (Optional)</label>
                    <input type="url" value={videoUrlInput} onChange={e => setVideoUrlInput(e.target.value)} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" placeholder="YouTube/Vimeo URL" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Affiliate Link (Amazon)</label>
                    <input required type="url" value={currentProduct?.affiliateUrl || ''} onChange={e => setCurrentProduct({...currentProduct, affiliateUrl: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Price ($)</label>
                      <input required type="number" step="0.01" value={currentProduct?.price || ''} onChange={e => setCurrentProduct({...currentProduct, price: Number(e.target.value)})} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Rating (1-5)</label>
                      <input required type="number" step="0.1" min="1" max="5" value={currentProduct?.rating || ''} onChange={e => setCurrentProduct({...currentProduct, rating: Number(e.target.value)})} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Category</label>
                    <input required type="text" value={currentProduct?.category || ''} onChange={e => setCurrentProduct({...currentProduct, category: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Pros (comma separated)</label>
                    <input type="text" value={prosInput} onChange={e => setProsInput(e.target.value)} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Cons (comma separated)</label>
                    <input type="text" value={consInput} onChange={e => setConsInput(e.target.value)} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500" />
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <input type="checkbox" id="bestOverall" checked={currentProduct?.isBestOverall || false} onChange={e => setCurrentProduct({...currentProduct, isBestOverall: e.target.checked})} className="w-5 h-5 rounded border-zinc-300 text-amber-600 focus:ring-amber-500" />
                    <label htmlFor="bestOverall" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Mark as "Best Overall"</label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Description</label>
                <textarea required rows={4} value={currentProduct?.description || ''} onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 outline-none focus:ring-2 focus:ring-amber-500 resize-none" />
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2 rounded-xl font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-xl font-medium transition-colors">
                  <Save className="w-5 h-5" /> Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
