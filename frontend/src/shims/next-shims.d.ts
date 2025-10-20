declare module 'next/link' {
  import * as React from 'react'
  type LinkProps = React.ComponentProps<'a'> & { href?: any; legacyBehavior?: boolean }
  const Link: React.ComponentType<LinkProps>
  export default Link
  export { Link }
}

declare module 'next/image' {
  import * as React from 'react'
  export type StaticImageData = { src: string; width: number; height: number; blurDataURL?: string }
  type ImageProps = React.ComponentProps<'img'> & {
    src: string | StaticImageData
    width?: number | string
    height?: number | string
    layout?: string
    priority?: boolean
    placeholder?: 'blur' | 'empty'
    blurDataURL?: string
  }
  const Image: React.ComponentType<ImageProps>
  export default Image
}

declare module 'next/navigation' {
  export function usePathname(): string | null
  export function useSearchParams(): URLSearchParams
  export function useRouter(): any
  export function useParams(): Record<string, string>
}

declare module 'next/font/local' {
  export default function localFont(options: any): { className?: string; variable?: string }
}
