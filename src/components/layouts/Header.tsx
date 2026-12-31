import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { COMPANY, ROUTES } from '../../constants/company'
import { ButtonLink } from '../ui/Button'
import { ArrowRightIcon, ChevronDownIcon, MenuIcon, SearchIcon, BrandMark } from '../ui/Icons'

interface HeaderProps {
  variant?: 'overlay' | 'solid'
}

export function Header({ variant = 'solid' }: HeaderProps) {
  const { pathname } = useLocation()
  const menuId = useId()
  const dropdownId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dropdownRef = useRef<HTMLUListElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const [destOpen, setDestOpen] = useState(false)
  const hoverPreviewRef = useRef(false)

  // Close mobile popover when route changes
  useEffect(() => {
    const mobileEl = mobileMenuRef.current
    if (mobileEl && typeof mobileEl.matches === 'function') {
      try {
        if (mobileEl.matches(':popover-open')) mobileEl.hidePopover()
      } catch {
        // Ignore if popover API is unsupported
      }
    }
    const dropdownEl = dropdownRef.current
    if (dropdownEl && typeof dropdownEl.matches === 'function') {
      try {
        if (dropdownEl.matches(':popover-open')) dropdownEl.hidePopover()
      } catch {
        // Ignore if popover API is unsupported
      }
    }
  }, [pathname])

  // Keep aria-expanded synced & compute fallback position when anchor positioning isn't supported
  useEffect(() => {
    const dropdown = dropdownRef.current
    if (!dropdown) return

    const onToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent
      const isOpen = toggleEvent.newState === 'open'
      setDestOpen(isOpen)
      if (!isOpen) {
        hoverPreviewRef.current = false
        return
      }
      if (
        triggerRef.current &&
        typeof CSS !== 'undefined' &&
        !CSS.supports('position-area', 'block-end')
      ) {
        const triggerRect = triggerRef.current.getBoundingClientRect()
        const menuRect = dropdown.getBoundingClientRect()
        let top = triggerRect.bottom + 8
        if (top + menuRect.height > window.innerHeight) {
          top = Math.max(8, triggerRect.top - menuRect.height - 8)
        }
        const left = Math.min(
          Math.max(8, triggerRect.left),
          Math.max(8, window.innerWidth - menuRect.width - 8),
        )
        dropdown.style.top = `${top}px`
        dropdown.style.left = `${left}px`
      }
    }

    dropdown.addEventListener('toggle', onToggle)
    return () => dropdown.removeEventListener('toggle', onToggle)
  }, [])

  const handleDesktopEnter = () => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const dropdown = dropdownRef.current
    if (!dropdown) return
    try {
      if (!dropdown.matches(':popover-open')) {
        hoverPreviewRef.current = true
        dropdown.showPopover({ source: triggerRef.current ?? undefined })
      }
    } catch {
      // Ignore if showPopover is unavailable
    }
  }

  const handleDesktopLeave = () => {
    if (!hoverPreviewRef.current) return
    const dropdown = dropdownRef.current
    if (!dropdown) return
    try {
      if (dropdown.matches(':popover-open')) dropdown.hidePopover()
    } catch {
      // Ignore if hidePopover is unavailable
    }
    hoverPreviewRef.current = false
  }

  const handleTriggerClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (hoverPreviewRef.current) {
      // Clicking while hover-previewing pins the dropdown open
      event.preventDefault()
      hoverPreviewRef.current = false
    }
  }

  const isOverlay = variant === 'overlay'

  return (
    <header className={`site-header ${isOverlay ? 'is-overlay' : ''}`}>
      <div className="atlas-container header-inner">
        <Link
          to={ROUTES.home}
          className="inline-flex items-center gap-[10px] text-inherit no-underline"
          aria-label={`${COMPANY.brandName} ${COMPANY.tagline} — Home`}
        >
          <BrandMark size={53} className="h-[44px] w-[44px] sm:h-[53px] sm:w-[53px]" />
          <div className="font-serif text-[25px] leading-none font-bold tracking-[-1px] sm:text-[29px]">
            {COMPANY.brandName}
            <small className="mt-1 block font-sans text-[10px] font-bold tracking-[3.8px]">
              {COMPANY.tagline}
            </small>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-[34px] lg:flex">
          {COMPANY.nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onPointerEnter={handleDesktopEnter}
                onPointerLeave={handleDesktopLeave}
                onBlur={(e) => {
                  const next = e.relatedTarget as Node | null
                  if (next && !e.currentTarget.contains(next)) {
                    hoverPreviewRef.current = false
                    try {
                      dropdownRef.current?.hidePopover()
                    } catch {
                      // Ignore
                    }
                  }
                }}
              >
                <button
                  ref={triggerRef}
                  type="button"
                  popoverTarget={dropdownId}
                  aria-expanded={destOpen}
                  aria-controls={dropdownId}
                  onClick={handleTriggerClick}
                  className="nav-trigger inline-flex cursor-pointer items-center gap-1.5 bg-transparent p-0 font-sans text-[15px] text-inherit transition-colors"
                >
                  {item.label}
                  <ChevronDownIcon size={17} />
                </button>
                <ul
                  id={dropdownId}
                  ref={dropdownRef}
                  {...({ popover: 'auto' } as Record<string, string>)}
                  className="dest-dropdown list-none"
                >
                  {item.children.map((child) => (
                    <li key={child.to}>
                      <NavLink to={child.to}>
                        <span>{child.label}</span>
                        {child.subtitle && (
                          <span className="text-[11px] uppercase tracking-[1.4px] text-gold/80">
                            {child.subtitle}
                          </span>
                        )}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-4 sm:gap-5">
          <Link
            to={ROUTES.search}
            aria-label="Search experiences"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-inherit transition-colors hover:text-gold"
          >
            <SearchIcon size={21} />
          </Link>

          <ButtonLink
            to={ROUTES.booking}
            variant={isOverlay ? 'gold' : 'primary'}
            className="hidden sm:inline-flex"
          >
            Book now
            <ArrowRightIcon />
          </ButtonLink>

          <button
            type="button"
            className="site-menu-btn inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-current/40 bg-transparent px-4 font-sans text-sm font-bold text-inherit lg:hidden"
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
          >
            <MenuIcon size={18} />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Narrow-viewport Popover Navigation */}
      <div
        id={menuId}
        ref={mobileMenuRef}
        {...({ popover: 'auto' } as Record<string, string>)}
        className="site-menu-popover"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {COMPANY.nav.map((item) => (
            <div key={item.label}>
              <NavLink
                to={item.to}
                className="block rounded-xl px-3 py-2.5 text-base font-medium text-cream-light no-underline transition-colors hover:bg-white/10 hover:text-gold"
              >
                {item.label}
              </NavLink>
              {item.children && (
                <div className="ml-3 flex flex-col border-l border-gold/25 pl-3">
                  {item.children.slice(0, 4).map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      className="rounded-lg px-2 py-1.5 text-sm text-cream-light/85 no-underline transition-colors hover:text-gold"
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <ButtonLink to={ROUTES.booking} variant="gold" className="w-full">
          Book now
          <ArrowRightIcon />
        </ButtonLink>
      </div>
    </header>
  )
}
