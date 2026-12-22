'use client'

import React, { useEffect, useRef } from 'react'
import { TabsField, useFormFields, useTabsField } from '@payloadcms/ui'
import type { TabsFieldClientProps } from 'payload'

const SERVICE_TYPE_TO_TAB_INDEX: Record<string, number> = {
  dryvan: 0,
  drayage: 1,
  dedicated: 2,
  partner3pl: 3,
}

export const ServiceTypeTabsField: React.FC<TabsFieldClientProps> = (props) => {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const serviceType = useFormFields(
    ([fields]) => (fields.serviceType?.value as string | undefined) ?? 'dryvan',
  )
  const { activeTab, setActiveTab } = useTabsField({ path: props.path ?? '' })

  const targetIndex = SERVICE_TYPE_TO_TAB_INDEX[serviceType] ?? 0

  useEffect(() => {
    if (activeTab !== targetIndex) {
      setActiveTab(targetIndex, { saveToPreferences: false })
    }
  }, [activeTab, setActiveTab, targetIndex])

  useEffect(() => {
    const container = wrapperRef.current
    if (!container) return

    const buttons = container.querySelectorAll<HTMLButtonElement>('.tabs-field__tab-button')
    buttons.forEach((button, index) => {
      const isSelected = index === targetIndex
      button.disabled = !isSelected
      button.setAttribute('aria-disabled', String(!isSelected))
    })
  }, [targetIndex, activeTab])

  return (
    <div ref={wrapperRef}>
      <TabsField {...props} />
    </div>
  )
}
