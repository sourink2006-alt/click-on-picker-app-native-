import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ordersData from '../data/orders.json';
import { DEV_MODE } from '../config/env';


type Product = {
  id: string;
  name: string;
  quantity: number;
  weight: string;
  aisle: string;
  shelf: string;
  barcode?: string;
  isColdChain?: boolean;
  imageUri?: string;
  picked: boolean;
  issue?: string;
  skipped?: boolean;
};

type Order = {
  id: string;
  status: 'assigned' | 'accepted' | 'picking' | 'cold_bag_verification' | 'ready_for_delivery' | 'completed';
  items: number;
  pickedItems: number;
  totalItems: number;
  pickProgress: number;
  timeRemaining: string;
  earnings: number;
  createdAt: string;
  products: Product[];
};

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  setCurrentOrder: (order: Order | null) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  toggleProductPicked: (orderId: string, productId: string) => void;
  reportIssue: (orderId: string, productId: string, issue: string) => void;
  addOrder: (order: Order) => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [
        ...(DEV_MODE ? [
          { id: 'ORD-7842', status: 'completed', earnings: 42, items: 3, pickedItems: 3, totalItems: 3, pickProgress: 1, timeRemaining: '0m', createdAt: new Date().toISOString(), products: [] } as Order,
          { id: 'ORD-7839', status: 'completed', earnings: 35, items: 2, pickedItems: 2, totalItems: 2, pickProgress: 1, timeRemaining: '0m', createdAt: new Date().toISOString(), products: [] } as Order,
          { id: 'ORD-7835', status: 'completed', earnings: 45, items: 4, pickedItems: 4, totalItems: 4, pickProgress: 1, timeRemaining: '0m', createdAt: new Date().toISOString(), products: [] } as Order
        ] : []),
        ...(ordersData as Order[])
      ],
      currentOrder: null,
      setCurrentOrder: (order) => set({ currentOrder: order }),
      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
          currentOrder: state.currentOrder?.id === orderId ? { ...state.currentOrder, status } : state.currentOrder,
        })),
      toggleProductPicked: (orderId, productId) =>
        set((state) => {
          // orders is the single source of truth — derive currentOrder from it after update
          const updatedOrders = state.orders.map((o) => {
            if (o.id !== orderId) return o;
            const updatedProducts = o.products.map((p) =>
              p.id === productId ? { ...p, picked: !p.picked } : p
            );
            const pickedCount = updatedProducts.filter(p => p.picked).length;
            return { ...o, products: updatedProducts, pickedItems: pickedCount, pickProgress: pickedCount / o.totalItems };
          });
          const updatedCurrentOrder =
            state.currentOrder?.id === orderId
              ? (updatedOrders.find(o => o.id === orderId) ?? state.currentOrder)
              : state.currentOrder;
          return { orders: updatedOrders, currentOrder: updatedCurrentOrder };
        }),
      reportIssue: (orderId, productId, issue) =>
        set((state) => {
          // orders is the single source of truth — derive currentOrder from it after update
          const updatedOrders = state.orders.map((o) => {
            if (o.id !== orderId) return o;
            const updatedProducts = o.products.map((p) =>
              p.id === productId ? { ...p, issue, skipped: true, picked: true } : p // Treat skipped items as 'picked' so progress continues
            );
            const pickedCount = updatedProducts.filter(p => p.picked).length;
            return { ...o, products: updatedProducts, pickedItems: pickedCount, pickProgress: pickedCount / o.totalItems };
          });
          const updatedCurrentOrder =
            state.currentOrder?.id === orderId
              ? (updatedOrders.find(o => o.id === orderId) ?? state.currentOrder)
              : state.currentOrder;
          return { orders: updatedOrders, currentOrder: updatedCurrentOrder };
        }),
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders.filter(o => o.id !== order.id)] })),
    }),
    {
      name: 'order-storage',
      storage: createJSONStorage(() => AsyncStorage),
      version: 2,
      migrate: (persistedState, version) => {
        if (version === 0 || version === 1) return undefined;
        return persistedState as OrderState;
      },
    }
  )
);
