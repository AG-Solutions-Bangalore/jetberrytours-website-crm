import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { COMPANY, ROUTES } from '../../constants/company'
import { ButtonLink } from '../ui/Button'
import { ArrowRightIcon, BrandMark, ChevronDownIcon, MenuIcon, SearchIcon } from '../ui/Icons'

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

  useEffect(() => {
    const dropdown = dropdownRef.current
    if (!dropdown) return

    const onToggle = (event: Event) => {
      const isOpen = (event as ToggleEvent).newState === 'open'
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
        ;(dropdown as unknown as { showPopover: (options?: { source?: HTMLElement }) => void }).showPopover({
          source: triggerRef.current ?? undefined,
        })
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
      event.preventDefault()
      hoverPreviewRef.current = false
    }
  }

  const isOverlay = variant === 'overlay'

  const headerClasses = isOverlay
    ? 'absolute inset-x-0 top-0 z-20 border-b border-white/25 bg-transparent text-[#fff8e7] text-[15px]'
    : 'relative z-20 border-b border-[#647e752c] bg-[#fcf9f1b0] text-body-ink backdrop-blur-[10px] text-[15px]'

  return (
    <header className={headerClasses}>
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:min-h-24 sm:gap-5 sm:px-[clamp(1.25rem,5vw,5.4rem)]">
        <Link
          to={ROUTES.home}
          className="inline-flex min-w-0 shrink items-center gap-2 text-inherit no-underline sm:gap-[10px]"
          aria-label={`${COMPANY.brandName} ${COMPANY.tagline} — Home`}
        >
          <BrandMark size={53} className="h-[36px] w-[36px] shrink-0 sm:h-[53px] sm:w-[53px]" />
          <div className="truncate font-serif text-[21px] leading-none font-bold tracking-[-0.6px] sm:text-[29px] sm:tracking-[-1px]">
            {COMPANY.brandName}
            <small className="mt-1 block font-sans text-[8.5px] font-bold tracking-[2.4px] sm:text-[10px] sm:tracking-[3.8px]">
              {COMPANY.tagline}
            </small>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden shrink-0 items-center gap-7 xl:flex 2xl:gap-[34px]">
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
                  className="inline-flex cursor-pointer items-center gap-1.5 bg-transparent p-0 font-sans text-[15px] text-inherit transition-colors hover:text-[#c78436]"
                >
                  {item.label}
                  <ChevronDownIcon size={17} />
                </button>
                <ul
                  id={dropdownId}
                  ref={dropdownRef}
                  {...({ popover: 'auto' } as Record<string, string>)}
                  className="dest-dropdown mt-2 min-w-[13.5rem] list-none overflow-visible rounded-2xl border border-gold-brass/55 bg-[#092a28f5] p-3 text-[#fff8e7] shadow-[var(--shadow-atlas)]"
                >
                  {item.children.map((child) => (
                    <li key={child.to}>
                      <NavLink
                        to={child.to}
                        className="flex items-center justify-between gap-4 rounded-[10px] px-3 py-2 text-sm text-[#fff8e7] no-underline transition-colors hover:bg-white/10 hover:text-gold aria-[current=page]:text-gold"
                      >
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
              <NavLink
                key={item.to}
                to={item.to}
                className="text-inherit no-underline transition-colors hover:text-[#c78436] aria-[current=page]:underline aria-[current=page]:decoration-[1.5px] aria-[current=page]:underline-offset-[6px]"
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
          <Link
            to={ROUTES.search}
            aria-label="Search experiences"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 motion-safe:hover:scale-105 hover:border-gold xl:border-transparent xl:bg-transparent xl:shadow-none xl:backdrop-blur-none xl:hover:border-transparent xl:hover:text-[#c78436] ${
              isOverlay
                ? 'border-gold/50 bg-[#061f1e]/85 text-[#fff8e7] shadow-[0_6px_18px_#020c0b99]'
                : 'border-[#647e7545] bg-cream-soft/90 text-body-ink shadow-sm'
            }`}
          >
            <SearchIcon size={19} className="xl:h-[21px] xl:w-[21px]" />
          </Link>

          {/* Wrapper avoids Tailwind utility collision between `hidden` and ButtonLink's internal `inline-flex` */}
          <div className="hidden xl:block">
            <ButtonLink to={ROUTES.booking} variant={isOverlay ? 'gold' : 'primary'}>
              Book now
              <ArrowRightIcon />
            </ButtonLink>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            className={`site-menu-btn inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 motion-safe:hover:scale-105 hover:border-gold xl:hidden ${
              isOverlay
                ? 'border-gold/50 bg-[#061f1e]/85 text-[#fff8e7] shadow-[0_6px_18px_#020c0b99]'
                : 'border-[#647e7545] bg-cream-soft/90 text-body-ink shadow-sm'
            }`}
            popoverTarget={menuId}
            popoverTargetAction="toggle"
            aria-controls={menuId}
          >
            <MenuIcon size={19} />
          </button>
        </div>
      </div>

      <div
        id={menuId}
        ref={mobileMenuRef}
        {...({ popover: 'auto' } as Record<string, string>)}
        className="site-menu-popover mt-2 max-h-[calc(100dvh-6.5rem)] w-[min(85dvw,22rem)] max-w-[calc(100dvw-2rem)] overflow-auto rounded-[18px] border border-gold-brass bg-[#092a28f5] p-5 text-[#fff8e7] shadow-[var(--shadow-atlas)]"
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {COMPANY.nav.map((item) => (
            <div key={item.label}>
              <NavLink
                to={item.to}
                className="block rounded-xl px-3 py-2.5 text-base font-medium text-cream-light no-underline transition-colors hover:bg-white/10 hover:text-gold aria-[current=page]:text-gold"
              >
                {item.label}
              </NavLink>
              {item.children && (
                <div className="ml-3 flex flex-col border-l border-gold/25 pl-3">
                  {item.children.slice(0, 4).map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      className="rounded-lg px-2 py-1.5 text-sm text-cream-light/85 no-underline transition-colors hover:text-gold aria-[current=page]:text-gold"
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
