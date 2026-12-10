import { Stats } from "../types";
import { ChartBar, AlertTriangle, Truck, Users, AlertOctagon } from "lucide-react";
import StatCard from "./common/StatCard";

interface StatsGridProps {
    stats: Stats | null;
}

function StatsGrid({ stats }: StatsGridProps) {
    const dangerCount = stats?.total_danger ?? 0;

    return (
        <div>
            <div style={{ marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <h3 style={{ margin: 0, fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)" }}>
                    Key Metrics
                </h3>
            </div>

            <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '14px', marginBottom: '24px' }}>
                {/* 1. Detections */}
                <StatCard
                    title="Total Detections"
                    value={(stats?.total_detections ?? 0).toLocaleString()}
                    subtitle="Logged events"
                    badge="Total"
                    icon={<ChartBar size={19} />}
                    color="#38bdf8"
                />

                {/* 2. Potholes */}
                <StatCard
                    title="Potholes"
                    value={(stats?.total_potholes ?? 0).toLocaleString()}
                    subtitle="Road defects"
                    badge="Hazards"
                    badgeColor="#f97316"
                    icon={<AlertTriangle size={19} />}
                    color="#f97316"
                />

                {/* 3. Vehicles */}
                <StatCard
                    title="Vehicles"
                    value={((stats?.total_cars ?? 0) + (stats?.total_trucks ?? 0)).toLocaleString()}
                    subtitle="Cars & trucks"
                    badge="Traffic"
                    icon={<Truck size={19} />}
                    color="#06b6d4"
                />

                {/* 4. People */}
                <StatCard
                    title="Pedestrians"
                    value={(stats?.total_people ?? 0).toLocaleString()}
                    subtitle="Foot traffic"
                    badge="People"
                    icon={<Users size={19} />}
                    color="#a78bfa"
                />

                {/* 5. Danger Alerts */}
                <StatCard
                    title="Danger Alerts"
                    value={dangerCount.toLocaleString()}
                    subtitle={dangerCount > 0 ? "Requires attention" : "No active alerts"}
                    badge={dangerCount > 0 ? "Alert" : "Clear"}
                    badgeColor={dangerCount > 0 ? "var(--danger)" : "var(--success)"}
                    icon={<AlertOctagon size={19} />}
                    color={dangerCount > 0 ? "var(--danger)" : "var(--success)"}
                />
            </div>
        </div>
    );
}

export default StatsGrid;
