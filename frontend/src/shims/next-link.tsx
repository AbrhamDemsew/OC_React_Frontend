import React from 'react'
import { Link as RRLink, To } from 'react-router-dom'

type Props = React.ComponentProps<typeof RRLink> & { href?: string }

const NextLink = React.forwardRef<any, Props>(({ to, href, children, ...rest }, ref) => {
  // support both `to` and `href` props (Next uses href)
  const target = (to ?? href) as To
  return (
    // @ts-ignore allow string paths too
    <RRLink ref={ref} to={target} {...rest}>
      {children}
    </RRLink>
  )
})

export default NextLink
export { NextLink as Link }
