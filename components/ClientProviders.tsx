'use client';

import MatomoTracker from './MatomoTracker'
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function ClientProviders() {
  const enableSpeedInsights =
    process.env.NEXT_PUBLIC_ENABLE_SPEED_INSIGHTS === 'true' ||
    process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'

  const isStaticPreview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1'

  return (
    <>
      {isStaticPreview ? null : <MatomoTracker />}
      {enableSpeedInsights && !isStaticPreview ? <SpeedInsights /> : null}
    </>
  )
}
