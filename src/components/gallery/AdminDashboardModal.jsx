import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Lock,
  Upload,
  FolderPlus,
  Trash2,
  Star,
  ArrowUp,
  ArrowDown,
  Image as ImageIcon,
  Check,
  LogOut,
  Loader2,
  Calendar,
} from 'lucide-react';

export function AdminDashboardModal({
  isOpen,
  onClose,
  categories,
  photos,
  events,
  token,
  onLoginSuccess,
  onLogout,
  onRefreshGallery,
  onSaveEvents,
}) {
  const [activeTab, setActiveTab] = useState('photos'); // 'photos' | 'events'
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const fileInputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadCategoryId, setUploadCategoryId] = useState(categories[0]?.id || 'engagement');
  const [uploadCaption, setUploadCaption] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadMsg, setUploadMsg] = useState('');
  const [uploadError, setUploadError] = useState('');

  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({ caption: '', categoryId: '' });

  // Event editor state
  const [eventDrafts, setEventDrafts] = useState(events || []);
  const [savingEvents, setSavingEvents] = useState(false);
  const [eventSavedMsg, setEventSavedMsg] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid passcode.');
      setPassword('');
      onLoginSuccess(data.token);
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFiles.length) {
      setUploadError('Please select at least one JPG, PNG, or WEBP image.');
      return;
    }
    setUploadError('');
    setIsUploading(true);
    setUploadProgress(0);
    setUploadMsg('Uploading photographs...');

    try {
      await new Promise((resolve, reject) => {
        const fd = new FormData();
        fd.append('categoryId', uploadCategoryId);
        fd.append('caption', uploadCaption);
        selectedFiles.forEach((f) => fd.append('photos', f));

        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/api/admin/photos');
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr.upload.onprogress = (ev) => {
          if (ev.lengthComputable) setUploadProgress(Math.round((ev.loaded / ev.total) * 100));
        };
        xhr.onload = () => {
          const data = JSON.parse(xhr.responseText || '{}');
          if (xhr.status >= 200 && xhr.status < 300) resolve(data);
          else reject(new Error(data.error || 'Upload failed.'));
        };
        xhr.onerror = () => reject(new Error('Network error while uploading.'));
        xhr.send(fd);
      });

      setSelectedFiles([]);
      setUploadCaption('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      setUploadMsg('Uploaded to persistent storage!');
      await onRefreshGallery();
      setTimeout(() => setUploadMsg(''), 2500);
    } catch (err) {
      setUploadError(err.message);
      setUploadMsg('');
    } finally {
      setIsUploading(false);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name: newCategoryName.trim() }),
    });
    if (res.ok) {
      const data = await res.json();
      setNewCategoryName('');
      setUploadCategoryId(data.category.id);
      await onRefreshGallery();
    }
  };

  const savePhotoEdit = async (id) => {
    await fetch(`/api/admin/photos/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(editDraft),
    });
    setEditingId(null);
    await onRefreshGallery();
  };

  const toggleFeatured = async (photo) => {
    await fetch(`/api/admin/photos/${photo.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ featured: !photo.featured }),
    });
    await onRefreshGallery();
  };

  const setCategoryCover = async (photo) => {
    await fetch(`/api/admin/categories/${photo.categoryId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ coverPhotoId: photo.id }),
    });
    await onRefreshGallery();
  };

  const movePhoto = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= photos.length) return;
    const next = [...photos];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    await fetch('/api/admin/photos/reorder', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ orderedIds: next.map((p) => p.id) }),
    });
    await onRefreshGallery();
  };

  const deletePhoto = async (id) => {
    await fetch(`/api/admin/photos/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await onRefreshGallery();
  };

  const handleSaveEventsSubmit = async (e) => {
    e.preventDefault();
    setSavingEvents(true);
    setEventSavedMsg('');
    try {
      await onSaveEvents(eventDrafts);
      setEventSavedMsg('Event details updated!');
      setTimeout(() => setEventSavedMsg(''), 2500);
    } finally {
      setSavingEvents(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18040B]/88 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl parchment-surface border border-[#C5A15B]/75 shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#C5A15B]/35">
              <div>
                <p className="font-display text-[10px] tracking-[0.28em] uppercase text-[#4B1024]">
                  Royal Studio
                </p>
                <h3 className="font-serif-royal text-2xl sm:text-3xl font-semibold text-[#300B19]">
                  Wedding Admin Dashboard
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {token && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-display tracking-[0.14em] uppercase border border-[#4B1024]/35 text-[#4B1024]"
                  >
                    <LogOut size={13} />
                    <span>Sign Out</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Admin Dashboard"
                  className="p-2 rounded-full bg-[#300B19] text-[#E9D9B8]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {!token ? (
              <form onSubmit={handleLogin} className="max-w-md mx-auto py-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#4B1024] text-[#E9D9B8]">
                  <Lock size={22} />
                </div>
                <h4 className="font-serif-royal text-2xl text-[#300B19]">Admin Authentication</h4>
                <p className="text-sm text-[#5C3542]">
                  Enter the royal admin passcode to upload photos, curate collections, or update
                  celebration details.
                </p>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin passcode"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C5A15B]/60 text-[#280B15]"
                />
                {authError && <p className="text-sm text-[#4B1024] font-semibold">{authError}</p>}
                <button type="submit" disabled={authLoading} className="royal-btn w-full">
                  {authLoading ? 'Verifying...' : 'Unlock Dashboard'}
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Tabs */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('photos')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-display text-xs tracking-[0.16em] uppercase ${
                      activeTab === 'photos'
                        ? 'bg-[#4B1024] text-[#E9D9B8]'
                        : 'bg-white/70 text-[#300B19] border border-[#C5A15B]/40'
                    }`}
                  >
                    <ImageIcon size={14} />
                    <span>Gallery &amp; Collections</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEventDrafts(events || []);
                      setActiveTab('events');
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-display text-xs tracking-[0.16em] uppercase ${
                      activeTab === 'events'
                        ? 'bg-[#4B1024] text-[#E9D9B8]'
                        : 'bg-white/70 text-[#300B19] border border-[#C5A15B]/40'
                    }`}
                  >
                    <Calendar size={14} />
                    <span>Wedding Events</span>
                  </button>
                </div>

                {activeTab === 'photos' ? (
                  <div className="space-y-6">
                    {/* Multi-Photo Upload */}
                    <form
                      onSubmit={handleUploadSubmit}
                      className="p-5 rounded-2xl bg-white/75 border border-[#C5A15B]/50 space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-display text-[10px] tracking-[0.2em] uppercase text-[#4B1024] mb-1">
                            Collection
                          </label>
                          <select
                            value={uploadCategoryId}
                            onChange={(e) => setUploadCategoryId(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C5A15B]/55 text-sm"
                          >
                            {categories.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block font-display text-[10px] tracking-[0.2em] uppercase text-[#4B1024] mb-1">
                            Caption (Optional)
                          </label>
                          <input
                            type="text"
                            value={uploadCaption}
                            onChange={(e) => setUploadCaption(e.target.value)}
                            placeholder="e.g., Ring Ceremony"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#C5A15B]/55 text-sm"
                          />
                        </div>
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/jpeg,image/jpg,image/png,image/webp"
                        onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full py-5 px-4 rounded-2xl border-2 border-dashed border-[#C5A15B]/65 bg-[#FFF9EF]/70 text-center"
                      >
                        <Upload size={22} className="mx-auto text-[#C5A15B] mb-1.5" />
                        <p className="text-sm font-medium text-[#300B19]">
                          {selectedFiles.length
                            ? `${selectedFiles.length} file(s) selected`
                            : 'Select multiple JPG, PNG, or WEBP photos'}
                        </p>
                      </button>

                      {isUploading && (
                        <div className="w-full h-2 rounded-full bg-[#E9D9B8] overflow-hidden">
                          <div
                            className="h-full bg-[#4B1024] transition-all"
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      )}
                      {uploadMsg && <p className="text-sm text-[#2F6B48]">{uploadMsg}</p>}
                      {uploadError && <p className="text-sm text-[#4B1024]">{uploadError}</p>}

                      <button type="submit" disabled={isUploading} className="royal-btn">
                        {isUploading ? (
                          <>
                            <Loader2 size={15} className="animate-spin" />
                            <span>Uploading {uploadProgress}%</span>
                          </>
                        ) : (
                          <>
                            <Upload size={15} />
                            <span>Upload Photographs</span>
                          </>
                        )}
                      </button>
                    </form>

                    {/* Create Category */}
                    <form
                      onSubmit={handleCreateCategory}
                      className="p-4 rounded-2xl bg-white/75 border border-[#C5A15B]/50 flex flex-col sm:flex-row gap-3"
                    >
                      <input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Create new collection name..."
                        className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#C5A15B]/55 text-sm"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full font-display text-xs tracking-[0.16em] uppercase bg-[#4B1024] text-[#E9D9B8]"
                      >
                        <FolderPlus size={14} />
                        <span>Add Collection</span>
                      </button>
                    </form>

                    {/* Photo List */}
                    <div className="space-y-2.5">
                      {photos.map((photo, idx) => {
                        const cat = categories.find((c) => c.id === photo.categoryId);
                        const isCover = cat?.coverPhotoId === photo.id;
                        const isEditing = editingId === photo.id;
                        return (
                          <div
                            key={photo.id}
                            className="p-3 rounded-2xl bg-white/80 border border-[#C5A15B]/45 flex flex-col sm:flex-row items-start sm:items-center gap-3"
                          >
                            <img
                              src={photo.url}
                              alt={photo.caption || 'Uploaded photo'}
                              className="w-16 h-16 rounded-xl object-cover shrink-0"
                            />
                            <div className="flex-1 min-w-0 w-full">
                              {isEditing ? (
                                <div className="flex flex-col sm:flex-row gap-2">
                                  <input
                                    type="text"
                                    value={editDraft.caption}
                                    onChange={(e) =>
                                      setEditDraft((d) => ({ ...d, caption: e.target.value }))
                                    }
                                    placeholder="Caption"
                                    className="flex-1 px-3 py-1.5 rounded-lg border border-[#C5A15B]/60 text-sm"
                                  />
                                  <select
                                    value={editDraft.categoryId}
                                    onChange={(e) =>
                                      setEditDraft((d) => ({ ...d, categoryId: e.target.value }))
                                    }
                                    className="px-3 py-1.5 rounded-lg border border-[#C5A15B]/60 text-sm"
                                  >
                                    {categories.map((c) => (
                                      <option key={c.id} value={c.id}>
                                        {c.name}
                                      </option>
                                    ))}
                                  </select>
                                  <button
                                    type="button"
                                    onClick={() => savePhotoEdit(photo.id)}
                                    className="px-3 py-1.5 rounded-lg bg-[#4B1024] text-[#E9D9B8] text-xs inline-flex items-center gap-1"
                                  >
                                    <Check size={13} /> Save
                                  </button>
                                </div>
                              ) : (
                                <>
                                  <p className="font-serif-royal text-lg text-[#300B19] truncate">
                                    {photo.caption || 'Untitled Photograph'}
                                  </p>
                                  <p className="font-display text-[10px] tracking-[0.16em] uppercase text-[#5C3542]">
                                    {cat?.name || 'Collection'}
                                    {photo.featured && ' • Featured'}
                                    {isCover && ' • Cover'}
                                  </p>
                                </>
                              )}
                            </div>

                            {!isEditing && (
                              <div className="flex flex-wrap gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => movePhoto(idx, -1)}
                                  disabled={idx === 0}
                                  className="p-1.5 rounded-lg border border-[#C5A15B]/45 disabled:opacity-30"
                                >
                                  <ArrowUp size={14} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => movePhoto(idx, 1)}
                                  disabled={idx === photos.length - 1}
                                  className="p-1.5 rounded-lg border border-[#C5A15B]/45 disabled:opacity-30"
                                >
                                  <ArrowDown size={14} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => toggleFeatured(photo)}
                                  className={`p-1.5 rounded-lg border ${
                                    photo.featured
                                      ? 'bg-[#C5A15B] text-[#300B19]'
                                      : 'border-[#C5A15B]/45'
                                  }`}
                                >
                                  <Star size={14} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setCategoryCover(photo)}
                                  className={`px-2 py-1 rounded-lg text-[10px] font-display uppercase border ${
                                    isCover
                                      ? 'bg-[#4B1024] text-[#E9D9B8]'
                                      : 'border-[#C5A15B]/45'
                                  }`}
                                >
                                  Cover
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingId(photo.id);
                                    setEditDraft({
                                      caption: photo.caption || '',
                                      categoryId: photo.categoryId,
                                    });
                                  }}
                                  className="px-2 py-1 rounded-lg text-[10px] font-display uppercase border border-[#C5A15B]/45"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deletePhoto(photo.id)}
                                  className="p-1.5 rounded-lg border border-[#4B1024]/35 text-[#4B1024]"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  /* Wedding Event Editor */
                  <form onSubmit={handleSaveEventsSubmit} className="space-y-4">
                    {eventDrafts.map((ev, i) => (
                      <div
                        key={ev.id}
                        className="p-4 rounded-2xl bg-white/80 border border-[#C5A15B]/50 space-y-3"
                      >
                        <h4 className="font-serif-royal text-xl font-semibold text-[#300B19]">
                          {ev.name}
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={ev.date}
                            onChange={(e) => {
                              const copy = [...eventDrafts];
                              copy[i] = { ...copy[i], date: e.target.value };
                              setEventDrafts(copy);
                            }}
                            placeholder="Date"
                            className="px-3 py-2 rounded-xl border border-[#C5A15B]/55 text-sm bg-white"
                          />
                          <input
                            type="text"
                            value={ev.time}
                            onChange={(e) => {
                              const copy = [...eventDrafts];
                              copy[i] = { ...copy[i], time: e.target.value };
                              setEventDrafts(copy);
                            }}
                            placeholder="Time"
                            className="px-3 py-2 rounded-xl border border-[#C5A15B]/55 text-sm bg-white"
                          />
                          <input
                            type="text"
                            value={ev.venue}
                            onChange={(e) => {
                              const copy = [...eventDrafts];
                              copy[i] = { ...copy[i], venue: e.target.value };
                              setEventDrafts(copy);
                            }}
                            placeholder="Venue"
                            className="px-3 py-2 rounded-xl border border-[#C5A15B]/55 text-sm bg-white"
                          />
                        </div>
                      </div>
                    ))}

                    {eventSavedMsg && <p className="text-sm text-[#2F6B48]">{eventSavedMsg}</p>}
                    <button type="submit" disabled={savingEvents} className="royal-btn">
                      {savingEvents ? 'Saving...' : 'Save Event Details'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
