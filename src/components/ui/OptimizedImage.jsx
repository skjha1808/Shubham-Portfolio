
const imageVariants = {
  profile:
  'aspect-[4/5] w-56 rounded-2xl object-cover object-top',

  project:
    'max-h-[360px] w-full rounded-xl object-contain',

  logo:
    'h-20 w-20 rounded-xl object-contain',

  default:
    'h-auto max-w-full object-contain',
}

function OptimizedImage({
  src,
  alt,
  variant = 'default',
  className = '',
  loading = 'lazy',
}) {
  const variantClasses =
    imageVariants[variant] || imageVariants.default

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      className={`${variantClasses} ${className}`}
    />
  )
}

export default OptimizedImage
