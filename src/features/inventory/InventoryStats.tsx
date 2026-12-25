import type { InventoryStatsData } from "../../types/product"
import StatCard from "./StatCard"

type InventoryStatsProps = {
    inventoryStats: InventoryStatsData;
}


export default function InventoryStats({ inventoryStats }: InventoryStatsProps) {

    return (
        <div className="inventory-stats">
            <StatCard label="Total units" value={inventoryStats.totalStock} /> 
            <StatCard label="Available" value={inventoryStats.availableStock} /> 
            <StatCard label="Rented" value={inventoryStats.rentedStock} /> 
            <StatCard label="Maintenance" value={inventoryStats.maintenanceStock} /> 
        </div>
    )
}