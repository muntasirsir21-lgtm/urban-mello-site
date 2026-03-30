import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const trackClick = async (productId: string, productTitle: string, destination: string) => {
  if (!db) return;

  try {
    await addDoc(collection(db, 'clicks'), {
      productId,
      productTitle,
      destination,
      timestamp: serverTimestamp(),
      userAgent: navigator.userAgent,
      referrer: document.referrer,
      path: window.location.pathname
    });
  } catch (error) {
    console.error('Error tracking click:', error);
  }
};
