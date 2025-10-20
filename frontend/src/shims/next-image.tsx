import React from 'react'

type Props = React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean }

const NextImage = React.forwardRef<HTMLImageElement, Props>(({ alt = '', src, className, style, fill, ...rest }, ref) => {
  const finalStyle = { ...(style || {}), objectFit: (style as any)?.objectFit || 'cover' }
  if (fill) {
    // when using fill, we expect parent to be position:relative
    return (
      <img ref={ref} src={src as string} alt={alt} className={className} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', ...finalStyle }} {...rest} />
    )
  }
  return <img ref={ref} src={src as string} alt={alt} className={className} style={finalStyle} {...rest} />
})

export default NextImage
