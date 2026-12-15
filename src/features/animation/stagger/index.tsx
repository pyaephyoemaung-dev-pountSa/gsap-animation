import { useGSAP } from '@gsap/react'
import { Link } from '@tanstack/react-router'
import gsap from 'gsap'

export const StaggerPage = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      yoyo: true,
      repeat: -1,
      repeatDelay: 0.5,
    })
    tl.to('.box', {
      duration: 1,
      scale: 0.1,
      y: 60,
      ease: 'power1.inOut',
      stagger: {
        grid: [5, 13],
        amount: 1,
        from: 'start',
        axis: 'x',
        ease: 'power2.in',
      },
    })
  }, [])
  return (
    <>
      <Link to='/'>Back</Link>
      <div className="max-w-6xl h-100 flex flex-wrap gap-3 m-auto">
        {
          // oxlint-disable-next-line unicorn/no-new-array
          new Array(64).fill(0).map((_, i) => (
            <div key={i} className="box w-12 h-12 rounded-lg bg-lime-500"></div>
          ))
        }
      </div>
    </>
  )
}
