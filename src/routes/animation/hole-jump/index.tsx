import { HoleJumpPage } from '#/features/animation/hole-jump'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/animation/hole-jump/')({
  component: HoleJumpPage,
})
