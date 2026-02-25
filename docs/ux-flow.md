# Zelos Tech MVP — UX Flow Notes

## 1. Client Portal

### 1.1 Auth & Onboarding
1. User lands on `client.zelos.tech` (or demo URL)
2. Enters work email → Supabase magic-link
3. First login: prompt to set company profile (name, contact number, billing email)

### 1.2 Dashboard
- Sections: `Active`, `Scheduled`, `Completed`
- Each order card shows pickup → dropoff, ETA, status chip
- Primary CTA: `Create Delivery`

### 1.3 Create Delivery Wizard
1. **Package Details**: item type (Documents / Electronics / Special), weight band, notes
2. **Pickup**: address autocomplete, contact person, time window
3. **Dropoff**: address, recipient, service instructions
4. **Review & Quote**: flat demo quote (e.g. SGD 35) + SLA reminder
5. **Confirmation**: order code generated, map placeholder, shareable link

### 1.4 Order Detail View
- Hero: status timeline (Created → Assigned → En Route → Arrived → Delivered)
- Mapbox map with courier marker + route polyline
- Courier card: name, contact button (disabled in demo)
- Activity log: timestamped events
- Proof of delivery button (uploads / simulated image)

## 2. Dispatcher Console

### 2.1 Login & Role Switching
- Same entry point, `role` flag from Supabase profile indicates dispatcher view

### 2.2 Orders Queue
- Table with columns: Order ID, Client, Pickup Window, Status, Assigned Courier
- Row action buttons: `Assign`, `Update Status`, `View Map`
- Filters: `Unassigned`, `In Transit`, `Completed`

### 2.3 Courier Pool
- List/grid of available couriers (simulated pods), each with:
  - Current load, capacity, region tag
  - Toggle `Available` / `Offline`
- Assign modal displays recommended couriers (nearest or manual pick)

### 2.4 Map Overview
- Dual-layer map: courier markers + order markers
- Click marker to open detail drawer
- Auto-refresh via Supabase channel or 2s polling

## 3. Courier Simulator / Control Panel
- Internal-only page ` /simulator `
- Functions:
  - Create dummy courier (name, vehicle type)
  - Assign route (pickup/dropoff coordinates) automatically after dispatcher assignment
  - Buttons to step through states (En Route → Arrived → Delivered)
  - Script updates location every X seconds along interpolated path

## 4. Key States / Wireframe References
1. **Client Dashboard Empty State**
   - Illustration + CTA `Create your first delivery`
2. **Order Form**
   - Two-column layout, progress indicator at top
3. **Order Detail**
   - Map on left (or top on mobile), timeline + info on right
4. **Dispatcher Orders Table**
   - Data grid with quick filters, color-coded statuses
5. **Dispatcher Map**
   - Full width map with side drawer for order list

## 5. Responsive Considerations
- Client portal must work on desktop + tablet; mobile read-only for now
- Dispatcher console optimized for 1280px+ (no need for mobile)
- Shared components (cards, buttons) follow Zelos Tech brand system

## 6. Next Steps
- Translate flows into low-fi wireframes (Figma)
- Validate with Jason, then feed into AI design tooling for high-fi
