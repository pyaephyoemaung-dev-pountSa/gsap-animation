import { FirstAnimationPage } from '#/features/animation/firstanimation'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/animation/firstanimation/')({
  component: FirstAnimationPage,
})
