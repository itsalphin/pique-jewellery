'use client'

import { useId, useState } from 'react'
import { clsx } from 'clsx'

interface OptionGroupProps {
  label: string
  options: { id: string; label: string; disabled?: boolean }[]
  required?: boolean
  defaultSelected?: string
}

// A row of buttons where one is chosen, for example the metal or the ring size.
// The group has a name and the chosen button says so, not only by its color.
export default function OptionGroup({ label, options, required = false, defaultSelected }: OptionGroupProps) {
  const labelId = useId()
  const [selected, setSelected] = useState<string | undefined>(defaultSelected)

  return (
    <div role="group" aria-labelledby={labelId} className="mb-6">
      <p id={labelId} className="label-brand text-silver/75 text-[0.6rem] mb-3">
        {label}
        {required && (
          <>
            <span className="text-gold" aria-hidden="true"> *</span>
            <span className="sr-only"> (required)</span>
          </>
        )}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setSelected(option.id)}
            aria-pressed={selected === option.id}
            disabled={option.disabled}
            className={clsx(
              'min-w-[2.75rem] px-4 py-2 font-sans text-[0.6rem] tracking-wide border transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:line-through',
              selected === option.id
                ? 'border-white bg-white text-black'
                : 'border-white/20 text-ivory/70 enabled:hover:border-white enabled:hover:text-ivory'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
