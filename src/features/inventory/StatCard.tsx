
type StatCardProps = {
    label: string,
    value: number
}

export default function StatCard({ label, value }: StatCardProps) {
    
    return (
        <dl className="stat-card">
            <div className="stat-card__content">
                <dt className="stat-card__name">
                    {label}
                </dt>

                <dd className="stat-card__value">
                    {value}
                </dd>
            </div>
        </dl>
    )
}