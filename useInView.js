import { useEffect, useRef, useState } from 'react'

export default function useInView(options){
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(()=>{
    if(!ref.current) return
    const obs = new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting) setInView(true)
    }, options)
    obs.observe(ref.current)
    return ()=> obs.disconnect()
  },[ref, options])

  return [ref, inView]
}
