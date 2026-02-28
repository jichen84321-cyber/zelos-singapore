"use client";

interface MapPlaceholderProps {
  pickupCoords?: [number, number];
  dropoffCoords?: [number, number];
  currentCoords?: [number, number] | null;
  height?: string;
  showLabels?: boolean;
  couriers?: Array<{ id: string; name: string; coords: [number, number]; available: boolean }>;
  orders?: Array<{ id: string; pickupCoords: [number, number]; dropoffCoords: [number, number]; currentCoords: [number, number] | null; status: string }>;
}

// Convert real Singapore coords to SVG viewport
function toSVG(coords: [number, number]): [number, number] {
  // Singapore bounding box: lng 103.6 - 104.1, lat 1.2 - 1.47
  const x = ((coords[0] - 103.6) / 0.5) * 560 + 20;
  const y = ((1.47 - coords[1]) / 0.27) * 280 + 10;
  return [x, y];
}

export default function MapPlaceholder({
  pickupCoords,
  dropoffCoords,
  currentCoords,
  height = "300px",
  showLabels = true,
  couriers,
  orders,
}: MapPlaceholderProps) {
  const pickup = pickupCoords ? toSVG(pickupCoords) : null;
  const dropoff = dropoffCoords ? toSVG(dropoffCoords) : null;
  const current = currentCoords ? toSVG(currentCoords) : null;

  return (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: "16px",
        overflow: "hidden",
        background: "#0D192B",
        position: "relative",
      }}
    >
      <svg viewBox="0 0 600 300" style={{ width: "100%", height: "100%" }}>
        {/* Grid lines for Singapore */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1a2d45" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="600" height="300" fill="url(#grid)" />

        {/* Singapore outline (simplified) */}
        <path
          d="M 80 120 Q 120 80 200 70 Q 300 50 400 80 Q 460 100 500 130 Q 520 160 500 190 Q 450 220 380 230 Q 300 240 200 220 Q 130 200 100 170 Q 70 150 80 120 Z"
          fill="#132238"
          stroke="#1F4DFF"
          strokeWidth="1"
          opacity="0.4"
        />

        {/* SINGAPORE text */}
        <text x="280" y="280" fill="#1a3050" fontSize="11" textAnchor="middle" fontFamily="monospace">
          SINGAPORE
        </text>

        {/* Overview mode: show all orders and couriers */}
        {orders?.map((order) => {
          const p = toSVG(order.pickupCoords);
          const d = toSVG(order.dropoffCoords);
          const c = order.currentCoords ? toSVG(order.currentCoords) : null;
          return (
            <g key={order.id}>
              {/* Route line */}
              <line x1={p[0]} y1={p[1]} x2={d[0]} y2={d[1]} stroke="#1F4DFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
              {/* Pickup */}
              <circle cx={p[0]} cy={p[1]} r="4" fill="#FFC857" />
              {/* Dropoff */}
              <circle cx={d[0]} cy={d[1]} r="4" fill="#29F4C1" />
              {/* Current position */}
              {c && order.status === "en_route" && (
                <circle cx={c[0]} cy={c[1]} r="6" fill="#1F4DFF" stroke="#4A6FFF" strokeWidth="2" className="animate-pulse-slow" />
              )}
            </g>
          );
        })}

        {couriers?.map((courier) => {
          const pos = toSVG(courier.coords);
          return (
            <g key={courier.id}>
              <circle cx={pos[0]} cy={pos[1]} r="5" fill={courier.available ? "#29F4C1" : "#FFC857"} stroke="#0D192B" strokeWidth="2" />
              <text x={pos[0]} y={pos[1] - 10} fill="#8E95A6" fontSize="8" textAnchor="middle">
                {courier.name.split(" ").pop()}
              </text>
            </g>
          );
        })}

        {/* Single order mode */}
        {pickup && dropoff && (
          <>
            {/* Route line */}
            <line
              x1={pickup[0]}
              y1={pickup[1]}
              x2={dropoff[0]}
              y2={dropoff[1]}
              stroke="#1F4DFF"
              strokeWidth="2"
              strokeDasharray="6 4"
              opacity="0.6"
            />

            {/* Pickup marker */}
            <g>
              <circle cx={pickup[0]} cy={pickup[1]} r="8" fill="#FFC857" stroke="#0D192B" strokeWidth="2" />
              <text x={pickup[0]} y={pickup[1] + 4} fill="#0D192B" fontSize="8" textAnchor="middle" fontWeight="bold">
                P
              </text>
              {showLabels && (
                <text x={pickup[0]} y={pickup[1] - 14} fill="#FFC857" fontSize="9" textAnchor="middle">
                  Pickup
                </text>
              )}
            </g>

            {/* Dropoff marker */}
            <g>
              <circle cx={dropoff[0]} cy={dropoff[1]} r="8" fill="#29F4C1" stroke="#0D192B" strokeWidth="2" />
              <text x={dropoff[0]} y={dropoff[1] + 4} fill="#0D192B" fontSize="8" textAnchor="middle" fontWeight="bold">
                D
              </text>
              {showLabels && (
                <text x={dropoff[0]} y={dropoff[1] - 14} fill="#29F4C1" fontSize="9" textAnchor="middle">
                  Dropoff
                </text>
              )}
            </g>

            {/* Current position (courier) */}
            {current && (
              <g>
                <circle cx={current[0]} cy={current[1]} r="10" fill="#1F4DFF" stroke="#4A6FFF" strokeWidth="3" className="animate-pulse-slow" />
                <text x={current[0]} y={current[1] + 3} fill="white" fontSize="7" textAnchor="middle" fontWeight="bold">
                  Z
                </text>
                {showLabels && (
                  <text x={current[0]} y={current[1] - 16} fill="#4A6FFF" fontSize="9" textAnchor="middle">
                    Pod
                  </text>
                )}
              </g>
            )}
          </>
        )}
      </svg>
    </div>
  );
}
