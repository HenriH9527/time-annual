"use client";

import { useState } from "react";
import { addCategoryAction, addContentItemAction, addYearAction } from "@/app/admin/actions";
import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export function AdminForms({ dbYears, dbCats }: { dbYears: any[], dbCats: any[] }) {
  const [activeTab, setActiveTab] = useState<"content" | "years" | "categories" | "images">("content");
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadFolder, setUploadFolder] = useState<string>("films");
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.push("/admin/login");
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setUploading(true);
    setUploadedImageUrl(null);
    const formData = new FormData();
    formData.append("file", e.target.files[0]);
    formData.append("folder", uploadFolder);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setUploadedImageUrl(data.url);
      } else {
        alert("Upload failed: " + data.error);
      }
    } catch (err) {
      alert("Error uploading image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex w-full min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-neutral-900 border-r border-neutral-800 p-6 flex flex-col">
        <h2 className="text-xl font-bold text-white mb-8 tracking-wider">APP ADMIN</h2>
        <nav className="flex-1 space-y-2">
          {["content", "years", "categories", "images"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`w-full text-left px-4 py-2 rounded-md capitalize transition-colors ${
                activeTab === tab ? "bg-white text-black font-medium" : "text-neutral-400 hover:text-white hover:bg-neutral-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="mt-aut px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-md transition-colors w-full text-left"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10 bg-black overflow-y-auto">
        <div className="max-w-3xl">
          {/* CONTENT TAB */}
          {activeTab === "content" && (
            <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h1 className="text-3xl font-bold text-white mb-6">Add Content Item</h1>
              <form action={addContentItemAction} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">ID (e.g. concert-2025)</label>
                    <input name="id" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Year</label>
                    <select name="yearId" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white">
                      {dbYears.map(y => <option key={y.year} value={y.year}>{y.year}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Category</label>
                    <select name="categoryId" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white">
                      {dbCats.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Title</label>
                    <input name="title" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1">Summary</label>
                  <textarea name="summary" required rows={2} className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1">Detail</label>
                  <textarea name="detail" required rows={4} className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Meta</label>
                    <input name="meta" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Accent (Hex)</label>
                    <input name="accent" required defaultValue="#ffffff" className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Tone (light/dark)</label>
                    <select name="tone" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white">
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1">Image URL (from MinIO / Images tab)</label>
                  <input name="imageUrl" className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" placeholder="https://..." />
                </div>

                <div className="pt-4">
                  <button type="submit" className="px-6 py-2 bg-white text-black font-medium rounded-md hover:bg-neutral-200 transition-colors">
                    Save Content
                  </button>
                </div>
              </form>
            </section>
          )}

          {/* YEARS TAB */}
          {activeTab === "years" && (
            <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h1 className="text-3xl font-bold text-white mb-6">Add Year</h1>
              <form action={addYearAction} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1">Year (e.g. 2026)</label>
                  <input type="number" name="year" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1">Headline</label>
                  <input name="headline" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1">Atmosphere</label>
                  <textarea name="atmosphere" required rows={3} className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                </div>
                <button type="submit" className="px-6 py-2 bg-white text-black font-medium rounded-md hover:bg-neutral-200 transition-colors">
                  Save Year
                </button>
              </form>
            </section>
          )}

          {/* CATEGORIES TAB */}
          {activeTab === "categories" && (
            <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h1 className="text-3xl font-bold text-white mb-6">Add Category</h1>
              <form action={addCategoryAction} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">ID (e.g. tech)</label>
                    <input name="id" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Label</label>
                    <input name="label" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-400 mb-1">Short Label</label>
                    <input name="shortLabel" required className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-400 mb-1">Lead Text</label>
                  <textarea name="lead" required rows={2} className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white" />
                </div>
                <button type="submit" className="px-6 py-2 bg-white text-black font-medium rounded-md hover:bg-neutral-200 transition-colors">
                  Save Category
                </button>
              </form>
            </section>
          )}

          {/* IMAGES TAB */}
          {activeTab === "images" && (
            <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <h1 className="text-3xl font-bold text-white mb-6">Image Upload</h1>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-400 mb-2">Upload Folder</label>
                <select 
                  value={uploadFolder}
                  onChange={(e) => setUploadFolder(e.target.value)}
                  className="w-full max-w-xs px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-md focus:outline-none focus:border-white text-white"
                >
                  <option value="films">Films</option>
                  <option value="movies">Movies</option>
                  <option value="events">Events</option>
                  <option value="animations">Animations</option>
                </select>
              </div>

              <div className="p-8 border-2 border-dashed border-neutral-800 rounded-xl bg-neutral-900/50 flex flex-col items-center justify-center relative">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={uploadImage}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={uploading}
                />
                <div className="text-center pointer-events-none">
                  {uploading ? (
                    <div className="text-neutral-400 font-medium">Uploading to MinIO...</div>
                  ) : (
                    <>
                      <div className="text-4xl mb-3">📁</div>
                      <div className="text-neutral-300 font-medium">Click or drag image to upload</div>
                      <div className="text-neutral-500 text-sm mt-1">Supports PNG, JPG, WebP</div>
                    </>
                  )}
                </div>
              </div>

              {uploadedImageUrl && (
                <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                  <div className="text-emerald-400 font-medium mb-2">Upload Successful!</div>
                  <div className="flex gap-2">
                    <input 
                      readOnly 
                      value={uploadedImageUrl} 
                      className="flex-1 bg-black border border-neutral-800 rounded px-3 py-1.5 text-neutral-300 text-sm focus:outline-none"
                    />
                    <button 
                      onClick={() => navigator.clipboard.writeText(uploadedImageUrl)}
                      className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded text-sm transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                  <div className="mt-4 aspect-video relative rounded overflow-hidden bg-black/50 border border-neutral-800">
                    <img src={uploadedImageUrl} alt="Uploaded" className="object-contain w-full h-full" />
                  </div>
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
