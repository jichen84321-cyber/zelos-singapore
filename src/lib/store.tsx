"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import { AppState, AppAction, Order, OrderStatus } from "./types";
import { MOCK_ORDERS, MOCK_COURIERS } from "./mock-data";

const initialState: AppState = {
  role: null,
  userEmail: "",
  orders: MOCK_ORDERS,
  couriers: MOCK_COURIERS,
};

function generateOrderId(): string {
  const num = Math.floor(Math.random() * 900) + 100;
  return `ZEL-2026-${num}`;
}

function interpolateCoords(
  from: [number, number],
  to: [number, number],
  progress: number
): [number, number] {
  return [
    from[0] + (to[0] - from[0]) * progress,
    from[1] + (to[1] - from[1]) * progress,
  ];
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload.role, userEmail: action.payload.email };

    case "LOGOUT":
      return { ...state, role: null, userEmail: "" };

    case "CREATE_ORDER": {
      const now = new Date().toISOString();
      const newOrder: Order = {
        ...action.payload,
        id: generateOrderId(),
        status: "awaiting_dispatch",
        assignedCourierId: null,
        quote: Math.floor(Math.random() * 30) + 25,
        createdAt: now,
        updatedAt: now,
        currentCoords: null,
        events: [
          { status: "created", timestamp: now },
          { status: "awaiting_dispatch", timestamp: now },
        ],
      };
      return { ...state, orders: [newOrder, ...state.orders] };
    }

    case "ASSIGN_ORDER": {
      const now = new Date().toISOString();
      const courier = state.couriers.find((c) => c.id === action.payload.courierId);
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.payload.orderId
            ? {
                ...o,
                status: "assigned" as OrderStatus,
                assignedCourierId: action.payload.courierId,
                updatedAt: now,
                events: [
                  ...o.events,
                  {
                    status: "assigned" as OrderStatus,
                    timestamp: now,
                    note: `Assigned to ${courier?.name ?? "courier"}`,
                  },
                ],
              }
            : o
        ),
        couriers: state.couriers.map((c) =>
          c.id === action.payload.courierId
            ? { ...c, available: false, currentLoad: c.currentLoad + 1 }
            : c
        ),
      };
    }

    case "UPDATE_ORDER_STATUS": {
      const now = new Date().toISOString();
      return {
        ...state,
        orders: state.orders.map((o) => {
          if (o.id !== action.payload.orderId) return o;
          const updated: Order = {
            ...o,
            status: action.payload.status,
            updatedAt: now,
            events: [
              ...o.events,
              { status: action.payload.status, timestamp: now },
            ],
          };
          if (action.payload.status === "en_route") {
            updated.currentCoords = o.pickupCoords;
          }
          if (action.payload.status === "arrived") {
            updated.currentCoords = o.dropoffCoords;
          }
          if (action.payload.status === "delivered") {
            updated.currentCoords = o.dropoffCoords;
          }
          return updated;
        }),
        couriers:
          action.payload.status === "delivered"
            ? state.couriers.map((c) => {
                const order = state.orders.find(
                  (o) => o.id === action.payload.orderId
                );
                if (order && c.id === order.assignedCourierId) {
                  return {
                    ...c,
                    available: true,
                    currentLoad: Math.max(0, c.currentLoad - 1),
                  };
                }
                return c;
              })
            : state.couriers,
      };
    }

    case "TOGGLE_COURIER_AVAILABILITY": {
      return {
        ...state,
        couriers: state.couriers.map((c) =>
          c.id === action.payload.courierId
            ? { ...c, available: !c.available }
            : c
        ),
      };
    }

    case "UPDATE_COURIER_COORDS": {
      return {
        ...state,
        couriers: state.couriers.map((c) =>
          c.id === action.payload.courierId
            ? { ...c, coords: action.payload.coords }
            : c
        ),
      };
    }

    case "SIMULATE_MOVEMENT": {
      const order = state.orders.find((o) => o.id === action.payload.orderId);
      if (!order || order.status !== "en_route") return state;
      const progress = Math.random() * 0.3 + 0.1;
      const current = order.currentCoords ?? order.pickupCoords;
      const newCoords = interpolateCoords(current, order.dropoffCoords, progress);
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.payload.orderId
            ? { ...o, currentCoords: newCoords }
            : o
        ),
        couriers: state.couriers.map((c) =>
          c.id === order.assignedCourierId
            ? { ...c, coords: newCoords }
            : c
        ),
      };
    }

    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({ state: initialState, dispatch: () => {} });

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
