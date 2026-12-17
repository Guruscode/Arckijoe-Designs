'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useModal } from '@/context/modal-context'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { openModal } = useModal()

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center" aria-label="Arcki Joe Designs & Construction - Home">
          <Image
            src="/logo-full.png"
            alt="Arcki Joe Designs & Construction logo"
            width={828}
            height={168}
            className="h-9 w-auto sm:h-10"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* CTA Button - Desktop */}
        <Button
          onClick={openModal}
          className="hidden bg-primary hover:bg-primary/90 md:inline-flex"
        >
          Book Consultation
        </Button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground transition-colors hover:text-accent"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button
              onClick={() => {
                openModal()
                setIsOpen(false)
              }}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Book Consultation
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
