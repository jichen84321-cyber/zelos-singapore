export type Role = "client" | "dispatcher";

export type OrderStatus =
  | "awaiting_dispatch"
  | "assigned"
  | "en_route"
  | "arrived"
  | "delivered";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  awaiting_dispatch: "Awaiting Dispatch",
  assigned: "Assigned",
  en_route: "Zelos Pod En Route",
  arrived: "Pod Docked",
  delivered: "Delivered",
};

export type PackageType = "documents" | "electronics" | "special";

export interface Order {
  id: string;
  clientName: string;
  clientEmail: string;
  packageType: PackageType;
  weight: string;
  notes: string;
  pickupAddress: string;
  pickupContact: string;
  pickupWindow: string;
  dropoffAddress: string;
  dropoffRecipient: string;
  dropoffInstructions: string;
  status: OrderStatus;
  assignedCourierId: string | null;
  quote: number;
  createdAt: string;
  updatedAt: string;
  events: OrderEvent[];
  pickupCoords: [number, number];
  dropoffCoords: [number, number];
  currentCoords: [number, number] | null;
}

export interface OrderEvent {
  status: OrderStatus | "created";
  timestamp: string;
  note?: string;
}

export interface Courier {
  id: string;
  name: string;
  vehicleType: "pod" | "bike" | "van";
  region: string;
  available: boolean;
  currentLoad: number;
  capacity: number;
  coords: [number, number];
}

export interface AppState {
  role: Role | null;
  userEmail: string;
  orders: Order[];
  couriers: Courier[];
}

export type AppAction =
  | { type: "SET_ROLE"; payload: { role: Role; email: string } }
  | { type: "LOGOUT" }
  | { type: "CREATE_ORDER"; payload: Omit<Order, "id" | "status" | "assignedCourierId" | "createdAt" | "updatedAt" | "events" | "quote" | "currentCoords"> }
  | { type: "ASSIGN_ORDER"; payload: { orderId: string; courierId: string } }
  | { type: "UPDATE_ORDER_STATUS"; payload: { orderId: string; status: OrderStatus } }
  | { type: "TOGGLE_COURIER_AVAILABILITY"; payload: { courierId: string } }
  | { type: "UPDATE_COURIER_COORDS"; payload: { courierId: string; coords: [number, number] } }
  | { type: "SIMULATE_MOVEMENT"; payload: { orderId: string } };
