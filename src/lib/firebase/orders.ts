import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy,
  getDocs,
  Timestamp 
} from 'firebase/firestore';
import { db } from './config';
import { Order, CartItem } from '@/types';

const ORDERS_COLLECTION = 'orders';

export const ordersCollection = collection(db, ORDERS_COLLECTION);

// Create a new order
export async function createOrder(
  userId: string,
  items: CartItem[],
  total: number,
  shippingAddress: {
    name: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  },
  stripePaymentIntentId: string
): Promise<string> {
  try {
    const orderData = {
      userId,
      items: items.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image,
      })),
      total,
      status: 'processing',
      shippingAddress,
      stripePaymentIntentId,
      createdAt: Timestamp.now(),
    };

    const docRef = await addDoc(ordersCollection, orderData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
}

// Get orders for a specific user
export async function getUserOrders(userId: string): Promise<Order[]> {
  try {
    const q = query(
      ordersCollection,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
    })) as Order[];
  } catch (error) {
    console.error('Error getting user orders:', error);
    return [];
  }
}

