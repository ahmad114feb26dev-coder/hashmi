import { useState } from 'react'

const FALLBACK = '/images/hero-bg.jpg'

export default function SafeImage({ src, alt, className, fallback = FALLBACK }) {
  const [imgSrc, setImgSrc] = useState(src)

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (imgSrc !== fallback) setImgSrc(fallback)
      }}
    />
  )
}
