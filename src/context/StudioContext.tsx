import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_INSTAGRAM_POSTS,
  DEFAULT_STUDIO_SETTINGS,
} from '../data/studioContent';
import type {
  BookingRecord,
  BookingService,
  BookingStatus,
  EnquiryRecord,
  EnquiryStatus,
  GalleryCategory,
  GalleryItem,
  InstagramPost,
  StudioSettings,
} from '../types/studio';

interface CreateBookingInput {
  customerName: string;
  mobileNumber: string;
  vehicleModel: string;
  serviceType: BookingService;
  preferredDate: string;
  message: string;
}

interface CreateEnquiryInput {
  name: string;
  contact: string;
  subject: string;
  message: string;
}

interface StudioContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  selectedBookingService: BookingService;
  setSelectedBookingService: (service: BookingService) => void;
  scrollToBookingWithService: (service: BookingService) => void;

  galleryItems: GalleryItem[];
  instagramPosts: InstagramPost[];
  studioSettings: StudioSettings;
  isContentLoading: boolean;
  refreshPublicContent: () => Promise<void>;

  createBooking: (input: CreateBookingInput) => Promise<string>;
  createEnquiry: (input: CreateEnquiryInput) => Promise<string>;

  signInAsAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;

  adminBookings: BookingRecord[];
  adminEnquiries: EnquiryRecord[];
  isAdminDataLoading: boolean;
  loadAdminRecords: () => Promise<void>;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => Promise<void>;
  updateEnquiryStatus: (enquiryId: string, status: EnquiryStatus) => Promise<void>;

  addGalleryItem: (item: {
    title: string;
    category: GalleryCategory;
    imageUrl: string;
    vehicle: string;
    caption: string;
  }) => Promise<void>;
  replaceGalleryItem: (
    id: string,
    updates: {
      title: string;
      category: GalleryCategory;
      imageUrl: string;
      vehicle: string;
      caption: string;
    }
  ) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;

  addInstagramPost: (post: {
    caption: string;
    imageUrl: string;
    postUrl: string;
    serviceTag: string;
  }) => Promise<void>;
  deleteInstagramPost: (id: string) => Promise<void>;
  saveStudioSettings: (settings: StudioSettings) => Promise<void>;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [selectedBookingService, setSelectedBookingService] =
    useState<BookingService>('Ceramic Coating');

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(DEFAULT_GALLERY_ITEMS);
  const [instagramPosts, setInstagramPosts] = useState<InstagramPost[]>(DEFAULT_INSTAGRAM_POSTS);
  const [studioSettings, setStudioSettings] = useState<StudioSettings>(DEFAULT_STUDIO_SETTINGS);
  const [isContentLoading, setIsContentLoading] = useState(true);

  const [adminBookings, setAdminBookings] = useState<BookingRecord[]>([]);
  const [adminEnquiries, setAdminEnquiries] = useState<EnquiryRecord[]>([]);
  const [isAdminDataLoading, setIsAdminDataLoading] = useState(false);

  const scrollToBookingWithService = useCallback((service: BookingService) => {
    setSelectedBookingService(service);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Auth readiness gate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setAdminBookings([]);
        setAdminEnquiries([]);
        setAuthReady(true);
        return;
      }

      const isBootstrapAdmin =
        nextUser.emailVerified && nextUser.email === BOOTSTRAP_ADMIN_EMAIL;
      if (isBootstrapAdmin) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(nextUser.emailVerified && adminSnap.exists());
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  const refreshPublicContent = useCallback(async () => {
    setIsContentLoading(true);
    try {
      // Load gallery items
      const galleryQuery = query(
        collection(db, 'gallery_items'),
        orderBy('sortOrder', 'asc'),
        limit(50)
      );
      const gallerySnap = await getDocs(galleryQuery);
      if (!gallerySnap.empty) {
        const loaded: GalleryItem[] = gallerySnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title ?? ''),
            category: data.category as GalleryCategory,
            imageUrl: String(data.imageUrl ?? ''),
            vehicle: String(data.vehicle ?? ''),
            caption: String(data.caption ?? ''),
            sortOrder: Number(data.sortOrder ?? 0),
          };
        });
        setGalleryItems(loaded);
      } else {
        setGalleryItems(DEFAULT_GALLERY_ITEMS);
      }

      // Load Instagram showcase posts
      const igQuery = query(
        collection(db, 'instagram_posts'),
        orderBy('sortOrder', 'asc'),
        limit(24)
      );
      const igSnap = await getDocs(igQuery);
      if (!igSnap.empty) {
        const loadedIg: InstagramPost[] = igSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            caption: String(data.caption ?? ''),
            imageUrl: String(data.imageUrl ?? ''),
            postUrl: String(data.postUrl ?? ''),
            serviceTag: String(data.serviceTag ?? ''),
            sortOrder: Number(data.sortOrder ?? 0),
          };
        });
        setInstagramPosts(loadedIg);
      } else {
        setInstagramPosts(DEFAULT_INSTAGRAM_POSTS);
      }

      // Load studio settings
      const settingsSnap = await getDoc(doc(db, 'studio_settings', 'public'));
      if (settingsSnap.exists()) {
        const data = settingsSnap.data();
        setStudioSettings({
          googleMapsUrl:
            String(data.googleMapsUrl ?? DEFAULT_STUDIO_SETTINGS.googleMapsUrl),
          latitude: Number(data.latitude ?? DEFAULT_STUDIO_SETTINGS.latitude),
          longitude: Number(data.longitude ?? DEFAULT_STUDIO_SETTINGS.longitude),
          logoUrl: String(data.logoUrl ?? ''),
        });
      }
    } catch (error) {
      // Keep default showcase imagery if public collections are still empty or offline
      console.warn('Could not load Firestore public showcase content:', error);
    } finally {
      setIsContentLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicContent();
  }, [refreshPublicContent]);

  const createBooking = useCallback(async (input: CreateBookingInput): Promise<string> => {
    const newRef = doc(collection(db, 'bookings'));
    const uid = auth.currentUser?.uid ?? 'guest';
    const payload = {
      customerName: input.customerName.trim().slice(0, 100),
      mobileNumber: input.mobileNumber.trim().slice(0, 20),
      vehicleModel: input.vehicleModel.trim().slice(0, 120),
      serviceType: input.serviceType,
      preferredDate: input.preferredDate.trim().slice(0, 20),
      message: input.message.trim().slice(0, 1000),
      status: 'pending' as BookingStatus,
      userId: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(newRef, payload);
      return newRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `bookings/${newRef.id}`);
    }
  }, []);

  const createEnquiry = useCallback(async (input: CreateEnquiryInput): Promise<string> => {
    const newRef = doc(collection(db, 'enquiries'));
    const payload = {
      name: input.name.trim().slice(0, 100),
      contact: input.contact.trim().slice(0, 120),
      subject: input.subject.trim().slice(0, 120),
      message: input.message.trim().slice(0, 1500),
      status: 'new' as EnquiryStatus,
      createdAt: serverTimestamp(),
    };

    try {
      await setDoc(newRef, payload);
      return newRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `enquiries/${newRef.id}`);
    }
  }, []);

  const signInAsAdmin = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
  }, []);

  const loadAdminRecords = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setIsAdminDataLoading(true);
    try {
      const bookingsQ = query(
        collection(db, 'bookings'),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const bookingsSnap = await getDocs(bookingsQ);
      setAdminBookings(
        bookingsSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            customerName: String(data.customerName ?? ''),
            mobileNumber: String(data.mobileNumber ?? ''),
            vehicleModel: String(data.vehicleModel ?? ''),
            serviceType: data.serviceType as BookingService,
            preferredDate: String(data.preferredDate ?? ''),
            message: String(data.message ?? ''),
            status: data.status as BookingStatus,
            userId: String(data.userId ?? 'guest'),
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
          };
        })
      );

      const enquiriesQ = query(
        collection(db, 'enquiries'),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const enquiriesSnap = await getDocs(enquiriesQ);
      setAdminEnquiries(
        enquiriesSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name ?? ''),
            contact: String(data.contact ?? ''),
            subject: String(data.subject ?? ''),
            message: String(data.message ?? ''),
            status: data.status as EnquiryStatus,
            createdAt: data.createdAt,
          };
        })
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'bookings');
    } finally {
      setIsAdminDataLoading(false);
    }
  }, [authReady, isAdmin]);

  const updateBookingStatus = useCallback(
    async (bookingId: string, status: BookingStatus) => {
      const path = `bookings/${bookingId}`;
      try {
        await updateDoc(doc(db, 'bookings', bookingId), {
          status,
          updatedAt: serverTimestamp(),
        });
        setAdminBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    []
  );

  const updateEnquiryStatus = useCallback(
    async (enquiryId: string, status: EnquiryStatus) => {
      const path = `enquiries/${enquiryId}`;
      try {
        await updateDoc(doc(db, 'enquiries', enquiryId), { status });
        setAdminEnquiries((prev) =>
          prev.map((e) => (e.id === enquiryId ? { ...e, status } : e))
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    []
  );

  const addGalleryItem = useCallback(
    async (item: {
      title: string;
      category: GalleryCategory;
      imageUrl: string;
      vehicle: string;
      caption: string;
    }) => {
      const newRef = doc(collection(db, 'gallery_items'));
      const nextSort = galleryItems.length + 1;
      try {
        await setDoc(newRef, {
          title: item.title.trim().slice(0, 100),
          category: item.category,
          imageUrl: item.imageUrl.trim().slice(0, 1500),
          vehicle: item.vehicle.trim().slice(0, 100),
          caption: item.caption.trim().slice(0, 400),
          sortOrder: nextSort,
          updatedAt: serverTimestamp(),
        });
        await refreshPublicContent();
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `gallery_items/${newRef.id}`);
      }
    },
    [galleryItems.length, refreshPublicContent]
  );

  const replaceGalleryItem = useCallback(
    async (
      id: string,
      updates: {
        title: string;
        category: GalleryCategory;
        imageUrl: string;
        vehicle: string;
        caption: string;
      }
    ) => {
      const path = `gallery_items/${id}`;
      try {
        await updateDoc(doc(db, 'gallery_items', id), {
          title: updates.title.trim().slice(0, 100),
          category: updates.category,
          imageUrl: updates.imageUrl.trim().slice(0, 1500),
          vehicle: updates.vehicle.trim().slice(0, 100),
          caption: updates.caption.trim().slice(0, 400),
          updatedAt: serverTimestamp(),
        });
        await refreshPublicContent();
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [refreshPublicContent]
  );

  const deleteGalleryItem = useCallback(
    async (id: string) => {
      const path = `gallery_items/${id}`;
      try {
        await deleteDoc(doc(db, 'gallery_items', id));
        await refreshPublicContent();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [refreshPublicContent]
  );

  const addInstagramPost = useCallback(
    async (post: {
      caption: string;
      imageUrl: string;
      postUrl: string;
      serviceTag: string;
    }) => {
      const newRef = doc(collection(db, 'instagram_posts'));
      const nextSort = instagramPosts.length + 1;
      try {
        await setDoc(newRef, {
          caption: post.caption.trim().slice(0, 300),
          imageUrl: post.imageUrl.trim().slice(0, 1500),
          postUrl: post.postUrl.trim().slice(0, 500),
          serviceTag: post.serviceTag.trim().slice(0, 60),
          sortOrder: nextSort,
          updatedAt: serverTimestamp(),
        });
        await refreshPublicContent();
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `instagram_posts/${newRef.id}`);
      }
    },
    [instagramPosts.length, refreshPublicContent]
  );

  const deleteInstagramPost = useCallback(
    async (id: string) => {
      const path = `instagram_posts/${id}`;
      try {
        await deleteDoc(doc(db, 'instagram_posts', id));
        await refreshPublicContent();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [refreshPublicContent]
  );

  const saveStudioSettings = useCallback(async (settings: StudioSettings) => {
    const path = 'studio_settings/public';
    try {
      await setDoc(doc(db, 'studio_settings', 'public'), {
        googleMapsUrl: settings.googleMapsUrl.trim().slice(0, 600),
        latitude: Number(settings.latitude),
        longitude: Number(settings.longitude),
        logoUrl: settings.logoUrl.trim().slice(0, 1500),
        updatedAt: serverTimestamp(),
      });
      setStudioSettings(settings);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  return (
    <StudioContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        selectedBookingService,
        setSelectedBookingService,
        scrollToBookingWithService,
        galleryItems,
        instagramPosts,
        studioSettings,
        isContentLoading,
        refreshPublicContent,
        createBooking,
        createEnquiry,
        signInAsAdmin,
        signOutAdmin,
        adminBookings,
        adminEnquiries,
        isAdminDataLoading,
        loadAdminRecords,
        updateBookingStatus,
        updateEnquiryStatus,
        addGalleryItem,
        replaceGalleryItem,
        deleteGalleryItem,
        addInstagramPost,
        deleteInstagramPost,
        saveStudioSettings,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error('useStudio must be used inside StudioProvider');
  }
  return ctx;
}
