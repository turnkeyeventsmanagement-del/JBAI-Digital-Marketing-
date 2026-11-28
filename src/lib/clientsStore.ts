import { db, auth } from './firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc,
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot 
} from 'firebase/firestore';

export interface FirestoreClientRecord {
  id: string;
  name: string;
  phone: string;
  businessName: string;
  businessCategory: string;
  aboutBusiness: string;
  location: string;
  pricing: string;
  price?: string;
  photosLink: string;
  uploadedImages: any[];
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  slug: string;
  credits?: number;
  validUntil?: string;
  ratingSum?: number;
  ratingCount?: number;
}

export interface ReviewRecord {
  id: string;
  rating: number; // 1-5
  authorName: string;
  reviewText: string; // up to 600 chars
  phone?: string; // private
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  source?: string; // e.g. "ActivityKidz"
}

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(error instanceof Error ? error.message : String(error));
}

export async function createClientSubmission(clientData: Omit<FirestoreClientRecord, 'id' | 'status' | 'createdAt' | 'slug'>) {
  try {
    const slug = clientData.businessName.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Math.random().toString(36).substring(2, 6);
    const docRef = await addDoc(collection(db, 'clients'), {
      ...clientData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      slug,
      credits: 100,
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      ratingSum: 0,
      ratingCount: 0
    });
    return { id: docRef.id, slug, status: 'pending' };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'clients');
  }
}

export async function fetchApprovedClients(): Promise<FirestoreClientRecord[]> {
  try {
    const q = query(collection(db, 'clients'), where('status', '==', 'approved'));
    const snapshot = await getDocs(q);
    const list: FirestoreClientRecord[] = [];
    snapshot.forEach((d) => {
      list.push({ id: d.id, ...d.data() } as FirestoreClientRecord);
    });
    list.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'clients');
    return [];
  }
}

export async function fetchAllClientsForAdmin(): Promise<FirestoreClientRecord[]> {
  try {
    const snapshot = await getDocs(collection(db, 'clients'));
    const list: FirestoreClientRecord[] = [];
    snapshot.forEach((d) => {
      list.push({ id: d.id, ...d.data() } as FirestoreClientRecord);
    });
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'clients');
    return [];
  }
}

export async function updateClientStatus(clientId: string, status: 'approved' | 'rejected' | 'pending') {
  try {
    const ref = doc(db, 'clients', clientId);
    await updateDoc(ref, { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `clients/${clientId}`);
  }
}

export async function updateClientDetails(clientId: string, updatedData: Partial<FirestoreClientRecord>) {
  try {
    const ref = doc(db, 'clients', clientId);
    await updateDoc(ref, updatedData);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `clients/${clientId}`);
  }
}

export async function deleteClientRecord(clientId: string) {
  try {
    const ref = doc(db, 'clients', clientId);
    await deleteDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `clients/${clientId}`);
  }
}

// Review functions
export async function submitReview(clientId: string, reviewData: { rating: number; authorName: string; reviewText: string; phone?: string }) {
  try {
    if (reviewData.phone && reviewData.phone.trim()) {
      const cleanPhone = reviewData.phone.replace(/[^0-9]/g, '');
      const q = query(collection(db, 'clients', clientId, 'reviews'), where('phone', '==', cleanPhone));
      const snap = await getDocs(q);
      if (!snap.empty) {
        throw new Error('Limit one review per phone number per business.');
      }
    }

    const docRef = await addDoc(collection(db, 'clients', clientId, 'reviews'), {
      rating: Number(reviewData.rating),
      authorName: reviewData.authorName.trim(),
      reviewText: reviewData.reviewText.trim().slice(0, 600),
      phone: reviewData.phone ? reviewData.phone.replace(/[^0-9]/g, '') : '',
      status: 'pending',
      createdAt: new Date().toISOString()
    });
    return { id: docRef.id };
  } catch (error: any) {
    handleFirestoreError(error, OperationType.CREATE, `clients/${clientId}/reviews`);
  }
}

export async function fetchApprovedReviews(clientId: string): Promise<ReviewRecord[]> {
  try {
    const q = query(collection(db, 'clients', clientId, 'reviews'), where('status', '==', 'approved'));
    const snap = await getDocs(q);
    const list: ReviewRecord[] = [];
    snap.forEach((d) => {
      list.push({ id: d.id, ...d.data() } as ReviewRecord);
    });
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `clients/${clientId}/reviews`);
    return [];
  }
}

export async function fetchAllReviewsForAdmin(clientId: string): Promise<ReviewRecord[]> {
  try {
    const snap = await getDocs(collection(db, 'clients', clientId, 'reviews'));
    const list: ReviewRecord[] = [];
    snap.forEach((d) => {
      list.push({ id: d.id, ...d.data() } as ReviewRecord);
    });
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, `clients/${clientId}/reviews`);
    return [];
  }
}

export async function approveReview(clientId: string, reviewId: string, rating: number) {
  try {
    const reviewRef = doc(db, 'clients', clientId, 'reviews', reviewId);
    await updateDoc(reviewRef, { status: 'approved' });

    const clientRef = doc(db, 'clients', clientId);
    const clientSnap = await getDoc(clientRef);
    if (clientSnap.exists()) {
      const data = clientSnap.data();
      const currentSum = Number(data.ratingSum || 0);
      const currentCount = Number(data.ratingCount || 0);
      await updateDoc(clientRef, {
        ratingSum: currentSum + Number(rating),
        ratingCount: currentCount + 1
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `clients/${clientId}/reviews/${reviewId}`);
  }
}

export async function rejectReview(clientId: string, reviewId: string) {
  try {
    const reviewRef = doc(db, 'clients', clientId, 'reviews', reviewId);
    await updateDoc(reviewRef, { status: 'rejected' });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `clients/${clientId}/reviews/${reviewId}`);
  }
}

export async function addImportedReview(clientId: string, reviewData: { rating: number; authorName: string; reviewText: string; source: string }) {
  try {
    await addDoc(collection(db, 'clients', clientId, 'reviews'), {
      rating: Number(reviewData.rating),
      authorName: reviewData.authorName.trim(),
      reviewText: reviewData.reviewText.trim().slice(0, 600),
      source: reviewData.source.trim(),
      status: 'approved',
      createdAt: new Date().toISOString()
    });

    const clientRef = doc(db, 'clients', clientId);
    const clientSnap = await getDoc(clientRef);
    if (clientSnap.exists()) {
      const data = clientSnap.data();
      const currentSum = Number(data.ratingSum || 0);
      const currentCount = Number(data.ratingCount || 0);
      await updateDoc(clientRef, {
        ratingSum: currentSum + Number(reviewData.rating),
        ratingCount: currentCount + 1
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `clients/${clientId}/reviews`);
  }
}
