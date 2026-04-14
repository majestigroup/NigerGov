import Image from 'next/image';

export default function OfficialAvatar({
  photoUrl,
  name,
  size = 'md',
  className = '',
}: {
  photoUrl: string;
  name: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
}) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2);

  const sizeConfig = {
    sm: { container: 'w-9 h-9', text: 'text-xs', imgSize: 36 },
    md: { container: 'w-12 h-12', text: 'text-sm', imgSize: 48 },
    lg: { container: 'w-20 h-20', text: 'text-xl', imgSize: 80 },
    xl: { container: 'w-24 h-24', text: 'text-2xl', imgSize: 96 },
    hero: { container: 'w-28 h-28', text: 'text-4xl', imgSize: 112 },
  };

  const config = sizeConfig[size];

  if (photoUrl) {
    return (
      <div className={`${config.container} rounded-2xl overflow-hidden shrink-0 ${className}`}>
        <Image
          src={photoUrl}
          alt={name}
          width={config.imgSize}
          height={config.imgSize}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`${config.container} rounded-2xl bg-header-dark text-white flex items-center justify-center font-bold shrink-0 ${config.text} ${className}`}>
      {initials}
    </div>
  );
}
