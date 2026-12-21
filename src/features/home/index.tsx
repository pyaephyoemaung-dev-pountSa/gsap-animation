import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import CustomEase from 'gsap/CustomEase'
import CustomWiggle from 'gsap/src/CustomWiggle'
import { Link } from '@tanstack/react-router'

gsap.registerPlugin(CustomEase, CustomWiggle)

export const HomePage = () => {
  const title = ['g', 's', 'a', 'p', ' ', 'a', 'n', 'i', 'm', 'a', 't', 'i', 'o', 'n'];
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from('#one', {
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

    tl.from('#txt', {
      scale: 2,
      y: -1000,
      rotation: -360,
      skew: 30,
      ease: 'bounce',
      stagger: {
        from: 'random',
        axis: 'x',
        ease: 'power3.inOut',
        amount: 1,
      },
    }, '-=2')

    tl.to("#txt", {
      duration: 0.5,
      ease: CustomWiggle.create("myWiggle", {
        wiggles: 1,
        type: 'easeOut'
      }),
      stagger: {
        from: 'start',
        axis: 'x',
        ease: 'bounce.inOut',
        amount: 1,
        repeat: -1,
        yoyo: true,
        repeatDelay: 2
      },
      y: -20
    });
    tl.to('#txt', {
      color: '#ef4444',
      duration: 0.5,
      stagger: {
        from: 'start',
        amount:1,
      }
    }, '<')
    tl.to('#txt', {
      color: '#00ffff',
      duration: 0.5,
      stagger: {
        from: 'start',
        amount:1,
      }
    }, '+=1')
    tl.to('#txt', {
      color: '#ff0000',
      duration: 0.5,
      stagger: {
        from: 'start',
        amount:1,
      }
    }, '+=1')
    tl.to('#txt', {
      color: '#0000ff',
      duration: 0.5,
      stagger: {
        from: 'start',
        amount:1,
      }
    },'+=1')
  }, [])

  return (
    <>
      <h1 className="flex max-w-6xl mx-auto mt-20">
        {title.map((char, i) => (
          <span
            id='txt'
            key={i}
            className="letter uppercase text-xl font-semibold inline-block hover:text-5xl hover:transition-all hover:text-orange-600 cursor-pointer"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>
      <div className="h-dvh max-w-7xl flex flex-col items-center justify-center gap-2 mx-auto">
        <div id='one' className="bg-orange-500 rounded-md w-2xs hover:text-amber-50 h-13 flex hover:w-87.5 hover:h-18 hover:transition-all hover:duration-200 hover:space-y-6 items-center justify-center">
          <Link to='/animation/firstanimation'>First Animation</Link>
        </div>
        <div id='one' className="bg-sky-500 rounded-md w-2xs h-13 flex hover:text-amber-50 hover:w-87.5 hover:h-18 hover:transition-all hover:space-y-6 items-center justify-center">
          <Link to='/animation/control-callback'>Control Callback</Link>
        </div>
        <div id='one' className="bg-pink-400 rounded-md flex w-2xs h-13 hover:text-amber-50 hover:w-87.5 hover:h-18 hover:transition-all hover:space-y-6 items-center justify-center">
          <Link to='/animation/stagger'>Stagger</Link>
        </div>
        <div id='one' className="bg-green-400 rounded-md flex w-2xs h-13 hover:text-amber-50 hover:w-87.5 hover:h-18 hover:transition-all hover:space-y-6 items-center justify-center">
          <Link to='/animation/hole-jump'>Hole-jump</Link>
        </div>
      </div>
    </>
  )
}
