import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Image as ImageIcon,
  Instagram,
  LogIn,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import {
  BOOKING_STATUSES,
  ENQUIRY_STATUSES,
  GALLERY_CATEGORIES,
  type BookingStatus,
  type EnquiryStatus,
  type GalleryCategory,
} from '../types/studio';
import { STUDIO_IMAGES } from '../data/studioContent';
import { useStudio } from '../context/StudioContext';

interface AdminDrawerProps {
  open: boolean;
  initialTab?: 'bookings' | 'enquiries' | 'gallery' | 'instagram' | 'settings';
  onClose: () => void;
}

export function AdminDrawer({
  open,
  initialTab = 'bookings',
  onClose,
}: AdminDrawerProps) {
  const {
    user,
    isAdmin,
    signInAsAdmin,
    signOutAdmin,
    adminBookings,
    adminEnquiries,
    isAdminDataLoading,
    loadAdminRecords,
    updateBookingStatus,
    updateEnquiryStatus,
    galleryItems,
    addGalleryItem,
    replaceGalleryItem,
    deleteGalleryItem,
    instagramPosts,
    addInstagramPost,
    deleteInstagramPost,
    studioSettings,
    saveStudioSettings,
  } = useStudio();

  const [activeTab, setActiveTab] = useState<
    'bookings' | 'enquiries' | 'gallery' | 'instagram' | 'settings'
  >(initialTab);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Gallery add/edit state
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [gTitle, setGTitle] = useState('');
  const [gCategory, setGCategory] = useState<GalleryCategory>('Ceramic Coating');
  const [gImageUrl, setGImageUrl] = useState(STUDIO_IMAGES.ceramic);
  const [gVehicle, setGVehicle] = useState('');
  const [gCaption, setGCaption] = useState('');

  // Instagram add state
  const [igCaption, setIgCaption] = useState('');
  const [igImageUrl, setIgImageUrl] = useState(STUDIO_IMAGES.ppf);
  const [igPostUrl, setIgPostUrl] = useState('https://www.instagram.com/carzilla_doraha/');
  const [igTag, setIgTag] = useState('Ceramic Coating');

  // Settings state
  const [sMapsUrl, setSMapsUrl] = useState(studioSettings.googleMapsUrl);
  const [sLat, setSLat] = useState(String(studioSettings.latitude));
  const [sLng, setSLng] = useState(String(studioSettings.longitude));
  const [sLogoUrl, setSLogoUrl] = useState(studioSettings.logoUrl);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setSMapsUrl(studioSettings.googleMapsUrl);
    setSLat(String(studioSettings.latitude));
    setSLng(String(studioSettings.longitude));
    setSLogoUrl(studioSettings.logoUrl);
  }, [studioSettings]);

  useEffect(() => {
    if (open && isAdmin) {
      void loadAdminRecords();
    }
  }, [open, isAdmin, loadAdminRecords]);

  if (!open) return null;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInAsAdmin();
    } catch {
      setAuthError('Google Sign-In was cancelled or failed. Please try again.');
    }
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg(null);
    if (gTitle.trim().length < 2 || gImageUrl.trim().length < 1 || gVehicle.trim().length < 2) {
      setActionMsg('Please enter title, vehicle, and a valid image URL.');
      return;
    }

    if (editingGalleryId) {
      await replaceGalleryItem(editingGalleryId, {
        title: gTitle,
        category: gCategory,
        imageUrl: gImageUrl,
        vehicle: gVehicle,
        caption: gCaption,
      });
      setEditingGalleryId(null);
      setActionMsg('Gallery photo updated.');
    } else {
      await addGalleryItem({
        title: gTitle,
        category: gCategory,
        imageUrl: gImageUrl,
        vehicle: gVehicle,
        caption: gCaption,
      });
      setActionMsg('New photo added to Our Work gallery.');
    }

    setGTitle('');
    setGVehicle('');
    setGCaption('');
  };

  const handleAddInstagram = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg(null);
    if (igCaption.trim().length < 2 || igImageUrl.trim().length < 1) {
      setActionMsg('Please provide caption and image URL.');
      return;
    }
    await addInstagramPost({
      caption: igCaption,
      imageUrl: igImageUrl,
      postUrl: igPostUrl,
      serviceTag: igTag,
    });
    setIgCaption('');
    setActionMsg('Instagram showcase card added.');
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionMsg(null);
    const lat = Number(sLat);
    const lng = Number(sLng);
    if (!sMapsUrl.trim() || Number.isNaN(lat) || Number.isNaN(lng)) {
      setActionMsg('Please enter a valid Google Maps link and numeric coordinates.');
      return;
    }
    await saveStudioSettings({
      googleMapsUrl: sMapsUrl.trim(),
      latitude: lat,
      longitude: lng,
      logoUrl: sLogoUrl.trim(),
    });
    setActionMsg('Studio settings saved.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carzilla Studio Admin Portal"
      className="fixed inset-0 z-50 bg-[#101010]/85 backdrop-blur-sm flex justify-end"
    >
      <div className="w-full max-w-3xl bg-[#101010] border-l border-white/15 h-full flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-[#1C1C1C]">
          <div>
            <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-[#E53935]">
              CARZILLA MANAGEMENT
            </p>
            <h2 className="font-serif text-2xl text-[#F4D82E]">
              Studio Admin Portal
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 text-xs text-[#A5A5A5] hover:text-[#F8F5EC] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Studio Admin"
              className="w-10 h-10 border border-white/15 flex items-center justify-center text-[#F8F5EC] hover:text-[#F4D82E] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate or Admin Workspace */}
        <div className="flex-1 overflow-y-auto p-6">
          {!user ? (
            <div className="max-w-md mx-auto py-16 text-center">
              <p className="font-serif text-3xl text-[#F4D82E] mb-3">
                Authorized Studio Sign-In
              </p>
              <p className="text-sm text-[#A5A5A5] mb-8 leading-relaxed">
                Sign in with the studio administrator Google account to manage
                customer bookings, enquiries, gallery images, Instagram posts,
                and Google Maps settings.
              </p>
              {authError && (
                <p className="text-xs text-[#E53935] mb-4">{authError}</p>
              )}
              <button
                type="button"
                onClick={() => void handleSignIn()}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#E53935] text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#c62828] cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign in with Google</span>
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="max-w-md mx-auto py-16 text-center">
              <p className="font-serif text-2xl text-[#E53935] mb-2">
                Admin Access Required
              </p>
              <p className="text-sm text-[#A5A5A5] mb-6">
                Signed in as <span className="text-[#F8F5EC]">{user.email}</span>.
                This account does not have studio administrator permissions.
              </p>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="px-6 py-2.5 border border-white/20 text-xs uppercase tracking-[0.18em] text-[#F8F5EC] cursor-pointer"
              >
                Switch Account
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Tabs */}
              <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
                {[
                  { id: 'bookings', label: 'Bookings', icon: Calendar },
                  { id: 'enquiries', label: 'Enquiries', icon: Mail },
                  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
                  { id: 'instagram', label: 'Instagram', icon: Instagram },
                  { id: 'settings', label: 'Settings', icon: Settings },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setActiveTab(tab.id as typeof activeTab)
                      }
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-sans uppercase tracking-[0.16em] cursor-pointer ${
                        active
                          ? 'bg-[#E53935] text-[#F8F5EC]'
                          : 'bg-[#1C1C1C] text-[#A5A5A5] hover:text-[#F8F5EC]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {actionMsg && (
                <div className="p-3 border border-[#F4D82E]/50 bg-[#1C1C1C] text-xs text-[#F4D82E]">
                  {actionMsg}
                </div>
              )}

              {/* TAB 1: BOOKINGS */}
              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl text-[#F8F5EC]">
                      Customer Bookings ({adminBookings.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => void loadAdminRecords()}
                      className="inline-flex items-center gap-1.5 text-xs text-[#F4D82E] hover:underline cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {isAdminDataLoading ? (
                    <p className="text-sm text-[#A5A5A5]">Loading bookings...</p>
                  ) : adminBookings.length === 0 ? (
                    <p className="text-sm text-[#A5A5A5] py-8 border border-white/10 text-center">
                      No online bookings submitted yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {adminBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="p-4 bg-[#1C1C1C] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div>
                            <div className="flex items-center gap-2 text-xs text-[#F4D82E] uppercase tracking-[0.16em] mb-1">
                              <span>{booking.serviceType}</span>
                              <span>·</span>
                              <span className="tabular-nums">
                                {booking.preferredDate}
                              </span>
                            </div>
                            <p className="font-serif text-xl text-[#F8F5EC]">
                              {booking.customerName} — {booking.vehicleModel}
                            </p>
                            <p className="text-xs text-[#A5A5A5] tabular-nums mt-0.5">
                              Mobile: {booking.mobileNumber}
                            </p>
                            {booking.message && (
                              <p className="text-xs text-[#F8F5EC]/80 mt-2">
                                {booking.message}
                              </p>
                            )}
                          </div>

                          <select
                            aria-label={`Status for ${booking.customerName}`}
                            value={booking.status}
                            onChange={(e) =>
                              void updateBookingStatus(
                                booking.id,
                                e.target.value as BookingStatus
                              )
                            }
                            className="bg-[#101010] border border-white/15 px-3 py-2 text-xs text-[#F8F5EC] uppercase tracking-[0.14em]"
                          >
                            {BOOKING_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: ENQUIRIES */}
              {activeTab === 'enquiries' && (
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl text-[#F8F5EC]">
                    Contact Enquiries ({adminEnquiries.length})
                  </h3>
                  {adminEnquiries.length === 0 ? (
                    <p className="text-sm text-[#A5A5A5] py-8 border border-white/10 text-center">
                      No contact enquiries yet.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {adminEnquiries.map((enq) => (
                        <div
                          key={enq.id}
                          className="p-4 bg-[#1C1C1C] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div>
                            <p className="text-xs text-[#F4D82E] uppercase tracking-[0.16em] mb-1">
                              {enq.subject}
                            </p>
                            <p className="font-serif text-xl text-[#F8F5EC]">
                              {enq.name} ·{' '}
                              <span className="text-sm font-sans text-[#A5A5A5]">
                                {enq.contact}
                              </span>
                            </p>
                            <p className="text-xs text-[#F8F5EC]/80 mt-1.5">
                              {enq.message}
                            </p>
                          </div>

                          <select
                            aria-label={`Status for enquiry from ${enq.name}`}
                            value={enq.status}
                            onChange={(e) =>
                              void updateEnquiryStatus(
                                enq.id,
                                e.target.value as EnquiryStatus
                              )
                            }
                            className="bg-[#101010] border border-white/15 px-3 py-2 text-xs text-[#F8F5EC] uppercase tracking-[0.14em]"
                          >
                            {ENQUIRY_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: GALLERY MANAGER */}
              {activeTab === 'gallery' && (
                <div className="space-y-8">
                  <form
                    onSubmit={handleSaveGallery}
                    className="p-5 bg-[#1C1C1C] border border-white/10 space-y-4"
                  >
                    <h3 className="font-serif text-2xl text-[#F4D82E]">
                      {editingGalleryId
                        ? 'Replace / Edit Gallery Image'
                        : 'Add New Gallery Image'}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Title (e.g. Gloss Black Ceramic)"
                        value={gTitle}
                        onChange={(e) => setGTitle(e.target.value)}
                        className="bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                      />
                      <select
                        value={gCategory}
                        onChange={(e) =>
                          setGCategory(e.target.value as GalleryCategory)
                        }
                        className="bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                      >
                        {GALLERY_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Vehicle (e.g. Porsche 911)"
                        value={gVehicle}
                        onChange={(e) => setGVehicle(e.target.value)}
                        className="bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                      />
                      <input
                        type="url"
                        placeholder="Image URL (https://... or /src/assets/...)"
                        value={gImageUrl}
                        onChange={(e) => setGImageUrl(e.target.value)}
                        className="bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Short caption"
                      value={gCaption}
                      onChange={(e) => setGCaption(e.target.value)}
                      className="w-full bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                    />

                    <div className="flex items-center gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E53935] text-[#F8F5EC] text-xs uppercase tracking-[0.18em] cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>
                          {editingGalleryId ? 'Save Changes' : 'Add to Gallery'}
                        </span>
                      </button>
                      {editingGalleryId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingGalleryId(null);
                            setGTitle('');
                            setGVehicle('');
                            setGCaption('');
                          }}
                          className="px-4 py-2.5 border border-white/20 text-xs text-[#A5A5A5] cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="space-y-3">
                    <h4 className="text-xs uppercase tracking-[0.2em] text-[#A5A5A5]">
                      Current Gallery Items ({galleryItems.length})
                    </h4>
                    {galleryItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 bg-[#1C1C1C] border border-white/10 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-16 h-12 object-cover shrink-0 bg-[#101010]"
                          />
                          <div className="min-w-0">
                            <p className="text-sm text-[#F8F5EC] truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-[#A5A5A5] truncate">
                              {item.category} · {item.vehicle}
                            </p>
                          </div>
                        </div>

                        {!item.isDefault ? (
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingGalleryId(item.id);
                                setGTitle(item.title);
                                setGCategory(item.category);
                                setGImageUrl(item.imageUrl);
                                setGVehicle(item.vehicle);
                                setGCaption(item.caption);
                              }}
                              className="px-3 py-1.5 border border-[#F4D82E]/50 text-xs text-[#F4D82E] cursor-pointer"
                            >
                              Replace
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${item.title}`}
                              onClick={() => void deleteGalleryItem(item.id)}
                              className="p-2 text-[#E53935] hover:bg-[#E53935]/10 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-[11px] text-[#A5A5A5] shrink-0">
                            Built-in Showcase (Add custom items above to override)
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: INSTAGRAM FEED MANAGER */}
              {activeTab === 'instagram' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleAddInstagram}
                    className="p-5 bg-[#1C1C1C] border border-white/10 space-y-4"
                  >
                    <h3 className="font-serif text-2xl text-[#F4D82E]">
                      Add @carzilla_doraha Showcase Card
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Service Tag (e.g. Ceramic Coating)"
                        value={igTag}
                        onChange={(e) => setIgTag(e.target.value)}
                        className="bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                      />
                      <input
                        type="url"
                        placeholder="Instagram Post URL"
                        value={igPostUrl}
                        onChange={(e) => setIgPostUrl(e.target.value)}
                        className="bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                      />
                    </div>
                    <input
                      type="url"
                      placeholder="Image URL"
                      value={igImageUrl}
                      onChange={(e) => setIgImageUrl(e.target.value)}
                      className="w-full bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                    />
                    <input
                      type="text"
                      placeholder="Post caption"
                      value={igCaption}
                      onChange={(e) => setIgCaption(e.target.value)}
                      className="w-full bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E53935] text-[#F8F5EC] text-xs uppercase tracking-[0.18em] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Instagram Post</span>
                    </button>
                  </form>

                  <div className="space-y-3">
                    {instagramPosts.map((post) => (
                      <div
                        key={post.id}
                        className="p-3 bg-[#1C1C1C] border border-white/10 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={post.imageUrl}
                            alt={post.caption}
                            referrerPolicy="no-referrer"
                            className="w-12 h-14 object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs text-[#F4D82E] uppercase tracking-[0.15em]">
                              {post.serviceTag}
                            </p>
                            <p className="text-sm text-[#F8F5EC] truncate">
                              {post.caption}
                            </p>
                          </div>
                        </div>
                        {!post.isDefault && (
                          <button
                            type="button"
                            onClick={() => void deleteInstagramPost(post.id)}
                            className="p-2 text-[#E53935] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: STUDIO SETTINGS */}
              {activeTab === 'settings' && (
                <form
                  onSubmit={handleSaveSettings}
                  className="p-5 bg-[#1C1C1C] border border-white/10 space-y-5"
                >
                  <h3 className="font-serif text-2xl text-[#F4D82E]">
                    Studio Location &amp; Brand Logo Settings
                  </h3>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#A5A5A5] mb-2">
                      Editable Google Maps Directions Link
                    </label>
                    <input
                      type="url"
                      value={sMapsUrl}
                      onChange={(e) => setSMapsUrl(e.target.value)}
                      className="w-full bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] text-[#A5A5A5] mb-2">
                        Map Latitude
                      </label>
                      <input
                        type="number"
                        step="any"
                        value={sLat}
                        onChange={(e) => setSLat(e.target.value)}
                        className="w-full bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] text-[#A5A5A5] mb-2">
                        Map Longitude
                      </label>
                      <input
                        type="number"
                        step="any"
                        value={sLng}
                        onChange={(e) => setSLng(e.target.value)}
                        className="w-full bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] text-[#A5A5A5] mb-2">
                      Custom Carzilla Logo Image URL (Optional)
                    </label>
                    <input
                      type="text"
                      value={sLogoUrl}
                      onChange={(e) => setSLogoUrl(e.target.value)}
                      placeholder="Leave blank to use default Carzilla vector brand mark"
                      className="w-full bg-[#101010] border border-white/15 px-3 py-2.5 text-sm text-[#F8F5EC]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#E53935] text-[#F8F5EC] text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
                  >
                    Save Studio Settings
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
