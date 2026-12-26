import "./StatCard.css";

type StatCardProps = {
    label: string,
    value: number,
    variant?: "available" | "rented" | "maintenance"
}

export default function StatCard({ label, value, variant }: StatCardProps) {
    
    return (
        <dl className="stat-card">
            <div className="stat-card__content">
                <dt className="stat-card__name">
                    {label}
                </dt>

                <dd className={`stat-card__value${variant ? ` stat-card__value--${variant}` : ""}`}>
                    {value}
                </dd>
            </div>
        </dl>
    )
}