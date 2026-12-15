import { StaggerPage } from '#/features/animation/stagger'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/animation/stagger/')({
  component: StaggerPage,
})
