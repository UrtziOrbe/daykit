import type { InventorySummary } from "../../types/product";

type InventoryTableProps = {
    inventorySummary: InventorySummary[]
}

export default function InventoryTable({ inventorySummary }: InventoryTableProps) {

    return (
        <section className="inventory-summary">
            { inventorySummary.length ? 
                <table>
                    <caption>
                        Inventory Overview
                    </caption>
                    <thead>
                        <tr>
                        <th scope="col">Product</th>
                        <th scope="col">Price/day</th>
                        <th scope="col">Total</th>
                        <th scope="col">Available</th>
                        <th scope="col">Rented</th>
                        <th scope="col">Maintenance</th>
                        </tr>
                    </thead>
                    <tbody>
                        {inventorySummary.map(product => (
                        <tr key={product.id}>
                            <th scope="row">{product.name}</th>
                            <td>€{product.dailyPrice}</td>
                            <td>{product.totalStock}</td>
                            <td>{product.availableStock}</td>
                            <td>{product.rentedStock}</td>
                            <td>{product.maintenanceStock}</td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            :
                <h2>Empty inventory</h2>
            }
        </section>
    )
}