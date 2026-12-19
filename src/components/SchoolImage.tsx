import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SchoolImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export default function SchoolImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
  loading = 'lazy',
}: SchoolImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#F1EDE6] border border-[#DDD6CB] flex flex-col items-center justify-center p-6 text-center text-[#57534E]"
      >
        <BookOpen className="w-7 h-7 text-[#5C0F1E] mb-2" aria-hidden="true" />
        <p className="text-xs font-medium text-[#1C1917] max-w-[200px]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={{ objectPosition }}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
