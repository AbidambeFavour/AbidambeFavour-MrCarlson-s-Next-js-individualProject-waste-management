import { 
  User, 
  UserRole, 
  Client, 
  Collector, 
  Request, 
  RequestStatus,
  WasteType,
  Transaction,
  TransactionStatus,
  PaymentMethod,
  Review 
} from '@prisma/client';

// User types
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone: string;
  avatar?: string | null;
}

// Extended types with relations
export interface ClientWithUser extends Client {
  user: User;
}

export interface CollectorWithUser extends Collector {
  user: User;
}

export interface RequestWithRelations extends Request {
  client: ClientWithUser;
  collector: CollectorWithUser | null;
  transaction: Transaction | null;
  review: Review | null;
}

export interface RequestWithClient extends Request {
  client: ClientWithUser;
}

// Form types
export interface RegisterFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  // Collector specific
  serviceArea?: string;
  vehicleInfo?: string;
  licenseNumber?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface CreateRequestFormData {
  wasteType: WasteType;
  volume: string;
  address: string;
  latitude?: number;
  longitude?: number;
  scheduledDate: string;
  scheduledTime?: string;
  specialInstructions?: string;
  collectorId?: string;
}

export interface UpdateRequestStatusData {
  status: RequestStatus;
}

export interface CreateReviewData {
  rating: number;
  comment?: string;
}

export interface ProcessPaymentData {
  requestId: string;
  paymentMethod: PaymentMethod;
  phoneNumber: string;
}

export interface CreateCollectorData {
  name: string;
  email: string;
  phone: string;
  serviceArea: string;
  vehicleInfo?: string;
  licenseNumber?: string;
  bio?: string;
  experience?: number;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Dashboard stats
export interface DashboardStats {
  totalRequests: number;
  pendingRequests: number;
  completedRequests: number;
  totalEarnings: number;
  averageRating: number;
}

export interface AdminStats {
  totalClients: number;
  totalCollectors: number;
  totalTransactions: number;
  totalRevenue: number;
  pendingRequests: number;
  activeCollectors: number;
}

// Filter types
export interface CollectorFilters {
  available?: boolean;
  minRating?: number;
  serviceArea?: string;
  maxDistance?: number;
}

export interface RequestFilters {
  status?: RequestStatus;
  wasteType?: WasteType;
  dateFrom?: string;
  dateTo?: string;
}

// Notification types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  data?: Record<string, unknown>;
  createdAt: Date;
}

// Pricing configuration
export interface PricingConfig {
  wasteType: WasteType;
  basePrice: number;
  pricePerKg: number;
}
