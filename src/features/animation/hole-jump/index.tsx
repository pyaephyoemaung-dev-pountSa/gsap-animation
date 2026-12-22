import { useGSAP } from '@gsap/react'
import penguin from '../../../assets/Pengiun.svg'
import gsap from 'gsap'

export const HoleJumpPage = () => {
  useGSAP(() => {
    gsap
      .timeline({repeat:1,yoyo:true,repeatDelay:0.5})
      .from('.hole', {
        scale: 0,
        repeat: 1,
        yoyo: true,
      })
      .fromTo('.herman', { y: 160,scaleY:2 }, { y: -175, scaleY:1}, 0.2)
      .to('.herman', { y: 0, ease: 'power1.in' }, '>')
      .to('.herman', { scaleY: 0.8, scaleX: 1.3, duration: 0.2, transformOrigin: '50% 100%', repeat: 1, yoyo: true })
      .to('shadows', { opacity: 1, duration: 0.2 }, 0.7)
      .to('shadows',{scaleX:0.7,ease:'power1.in'},'>')
  })

  return (
    <div className="demo relative w-100 h-100 bg-blue-500">
      <div className="shadows absolute w-37.5 h-5 left-31.25 top-72.5 bg-no-repeat"></div>
      <div className="hole absolute w-37.5 h-5 rounded-[50%] bg-black left-31.25 top-72.5" />

      <div className="hermanWrapper absolute overflow-hidden w-37.5 h-75 left-31.25 top-2.5">
        <img
          src={penguin}
          alt="herman"
          className="herman absolute left-6 bottom-0 w-25"
        />
      </div>
    </div>
  )
}
