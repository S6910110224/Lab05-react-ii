interface StatCardProps {
  title: string
  value: number
  color: 'blue' | 'amber' | 'green'
}

const colorClasses: Record<StatCardProps['color'], string> = {
  blue: 'border-blue-500 text-blue-600',
  amber: 'border-amber-500 text-amber-600',
  green: 'border-green-500 text-green-600',
}

function StatCard({ title, value, color }: StatCardProps) {
  return (
    <div
      className={`rounded-xl border-l-4 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${colorClasses[color]}`}
    >
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  )
}

export default StatCard