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
            <StatCard label="Available" value={inventoryStats.availableStock} variant="available" /> 
            <StatCard label="Rented" value={inventoryStats.rentedStock} variant="rented" /> 
            <StatCard label="Maintenance" value={inventoryStats.maintenanceStock} variant="maintenance" /> 
        </div>
    )
}