import type {
  DeliveryAddress,
  MenuItem,
  Order,
  OrderStatus,
  PaymentMethod,
  Restaurant,
  UserProfile,
} from '../types';

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      typeof data.error === 'string' ? data.error : 'Request failed'
    );
  }
  return data as T;
}

export const api = {
  getRestaurants: () =>
    request<{ restaurants: Restaurant[] }>('/api/restaurants'),

  getMenuItems: (params?: {
    restaurantId?: string;
    q?: string;
    category?: string;
    vegOnly?: boolean;
  }) => {
    const sp = new URLSearchParams();
    if (params?.restaurantId) sp.set('restaurantId', params.restaurantId);
    if (params?.q) sp.set('q', params.q);
    if (params?.category && params.category !== 'All')
      sp.set('category', params.category);
    if (params?.vegOnly) sp.set('vegOnly', 'true');
    const qs = sp.toString();
    return request<{ items: MenuItem[] }>(
      `/api/menu-items${qs ? `?${qs}` : ''}`
    );
  },

  signup: (payload: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    defaultAddress?: string;
  }) =>
    request<AuthResponse>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { email: string; password: string }) =>
    request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getMe: (token: string) =>
    request<{ user: UserProfile }>('/api/auth/me', {}, token),

  getAdminStatus: () =>
    request<{ configured: boolean }>('/api/auth/admin-status'),

  setupAdmin: (passcode: string) =>
    request<AuthResponse>('/api/auth/admin-setup', {
      method: 'POST',
      body: JSON.stringify({ passcode }),
    }),

  unlockAdmin: (passcode: string) =>
    request<AuthResponse>('/api/auth/admin-unlock', {
      method: 'POST',
      body: JSON.stringify({ passcode }),
    }),

  placeOrder: (
    payload: {
      items: { menuItemId: string; quantity: number }[];
      address: DeliveryAddress;
      paymentMethod: PaymentMethod;
      paymentDetail?: string;
      promoCode?: string;
    },
    token?: string | null
  ) =>
    request<{ order: Order }>(
      '/api/orders',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token
    ),

  getMyOrders: (token: string) =>
    request<{ orders: Order[] }>('/api/orders', {}, token),

  trackOrder: (orderCode: string) =>
    request<{ order: Order }>(
      `/api/orders/${encodeURIComponent(orderCode.trim())}`
    ),

  adminGetOrders: (token: string) =>
    request<{ orders: Order[] }>('/api/admin/orders', {}, token),

  adminUpdateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    token: string,
    note?: string
  ) =>
    request<{ order: Order }>(
      `/api/admin/orders/${orderId}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status, note }),
      },
      token
    ),

  adminCreateMenuItem: (
    payload: Omit<MenuItem, 'id'>,
    token: string
  ) =>
    request<{ item: MenuItem }>(
      '/api/admin/menu-items',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token
    ),

  adminUpdateMenuItem: (
    id: string,
    payload: Partial<MenuItem>,
    token: string
  ) =>
    request<{ item: MenuItem }>(
      `/api/admin/menu-items/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      },
      token
    ),

  adminDeleteMenuItem: (id: string, token: string) =>
    request<{ deleted: boolean }>(
      `/api/admin/menu-items/${id}`,
      { method: 'DELETE' },
      token
    ),
};
