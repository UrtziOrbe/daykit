import type { InventoryStatsData } from "../../types/product";
import StatCard from "./StatCard";
import "./InventoryStats.css";

type InventoryStatsProps = {
    inventoryStats: InventoryStatsData;
}


export default function InventoryStats({ inventoryStats }: InventoryStatsProps) {

    return (
        <div className="inventory-stats">
            <StatCard label="Total units" value={inventoryStats.totalStock} /> 
            <div className="inventory-stats__distribution" aria-hidden="true">
                <span
                    className="inventory-stats__segment inventory-stats__segment--available"
                    style={{ flex: `${inventoryStats.availableStock}`}}
                />
                <span
                    className="inventory-stats__segment inventory-stats__segment--rented"
                    style={{ flex: `${inventoryStats.rentedStock}`}}
                />
                <span
                    className="inventory-stats__segment inventory-stats__segment--maintenance"
                    style={{ flex: `${inventoryStats.maintenanceStock}`}}
                />
            </div>
            <StatCard label="Available" value={inventoryStats.availableStock} variant="available" /> 
            <StatCard label="Rented" value={inventoryStats.rentedStock} variant="rented" /> 
            <StatCard label="Maintenance" value={inventoryStats.maintenanceStock} variant="maintenance" /> 
        </div>
    )
}