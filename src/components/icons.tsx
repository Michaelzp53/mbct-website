import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function UseIcon({ id, className, ...rest }: IconProps & { id: string }) {
  return (
    <svg aria-hidden="true" className={className} {...rest}>
      <use href={`#${id}`} />
    </svg>
  )
}

export function IconArrowRight(props: IconProps) {
  return <UseIcon id="i-ar" {...props} />
}

export function IconArrowUpRight(props: IconProps) {
  return <UseIcon id="i-aur" {...props} />
}

export function IconChevronDown(props: IconProps) {
  return <UseIcon id="i-cd" {...props} />
}

export function IconChevronUp(props: IconProps) {
  return <UseIcon id="i-cu" {...props} />
}

export function IconMenu(props: IconProps) {
  return <UseIcon id="i-menu" {...props} />
}

export function IconX(props: IconProps) {
  return <UseIcon id="i-x" {...props} />
}

export function IconGlobe(props: IconProps) {
  return <UseIcon id="i-globe" {...props} />
}

export function IconSun(props: IconProps) {
  return <UseIcon id="i-sun" {...props} />
}

export function IconMoon(props: IconProps) {
  return <UseIcon id="i-moon" {...props} />
}

export function IconPhone(props: IconProps) {
  return <UseIcon id="i-phone" {...props} />
}

export function IconMail(props: IconProps) {
  return <UseIcon id="i-mail" {...props} />
}

export function IconCheck(props: IconProps) {
  return <UseIcon id="i-check" {...props} />
}

export function IconCopy(props: IconProps) {
  return <UseIcon id="i-copy" {...props} />
}
