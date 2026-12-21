
import { useGSAP } from '@gsap/react'
import penguin from '../../../assets/Pengiun.svg'
import gsap from 'gsap'

export const HoleJumpPage = () => {


  useGSAP(() => {
    gsap.timeline()
      .from(".hole", {
        scale: 0,
        repeat: 1,
        yoyo: true
      })
      .fromTo(".herman", { y: 110 }, { y: -175, ease: "power1.out" }, 0.2)
      .to(".herman", { y: 0, ease: "power1.in" },"> ")
  })

  return (
    <div className="demo relative w-100 h-100 bg-blue-500">
      {/* Hole is now a sibling, not the parent */}
      <div className="hole absolute w-37.5 h-5 rounded-[50%] bg-black left-31.25 top-72.5" />

      {/* Wrapper sits aligned with the hole's bottom edge */}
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
