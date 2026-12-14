import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export const HomePage = () => {
  useGSAP(() => {
    gsap.from('#one', {
      scale: 2,
      y: -1000,
      rotation: -360,
      skew: 30,

      duration: 1.5,
      ease: 'bounce.out',
      stagger: {
        from: 'random',
        axis: 'x',
        ease: 'power3.inOut',
        amount: 1,
      },
    })
  })
  return (
    <div className="h-dvh max-w-7xl flex items-center justify-center text-center gap-2 text-balance mx-auto">
      <div id="one" className="bg-red-600 size-20 rounded-md">
        A
      </div>
      <div id="one" className="bg-orange-600 size-20 rounded-md">
        N
      </div>
      <div id="one" className="bg-red-400 size-20 rounded-md">
        I
      </div>
      <div id="one" className="bg-indigo-600 size-20 rounded-md">
        M
      </div>
      <div id="one" className="bg-yellow-600 size-20 rounded-md">
        A
      </div>
      <div id="one" className="bg-green-600 size-20 rounded-md">
        T
      </div>
      <div id="one" className="bg-sky-600 size-20 rounded-md">
        I
      </div>
      <div id="one" className="bg-gray-600 size-20 rounded-md">
        O
      </div>
      <div id="one" className="bg-pink-600 size-20 rounded-md">
        M
      </div>
    </div>
  )
}
