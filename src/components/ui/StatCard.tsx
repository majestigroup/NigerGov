export default function StatCard({
  label,
  value,
  suffix,
  variant = 'default',
}: {
  label: string;
  value: number | string;
  suffix?: string;
  variant?: 'default' | 'danger' | 'success' | 'warning';
}) {
  const variantClasses = {
    default: 'border-border',
    danger: 'border-red-200 bg-red-50/50',
    success: 'border-green-200 bg-green-50/50',
    warning: 'border-amber-200 bg-amber-50/50',
  };

  const valueColors = {
    default: 'text-text-primary',
    danger: 'text-red-700',
    success: 'text-green-700',
    warning: 'text-amber-700',
  };

  return (
    <div className={`bg-white rounded-xl border p-5 ${variantClasses[variant]}`}>
      <p className="text-xs font-medium uppercase tracking-wider text-text-muted mb-2">{label}</p>
      <p className={`font-score text-3xl font-bold ${valueColors[variant]}`}>
        {value}{suffix && <span className="text-lg font-normal ml-0.5">{suffix}</span>}
      </p>
    </div>
  );
}
