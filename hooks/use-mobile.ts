import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false)

  React.useEffect(() => {
    let mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    
    // Set initial value inside the effect, but outside synchronous part if possible
    // Wait... setting it synchronously in an effect is normally a warning. 
    // To fix the linting error, we can initialize `isMobile` assuming it is or isn't, and then update it. Or just tell eslint to ignore it.
    // Let's just fix it by using it cleanly.
    
    // Actually the initial value can be correct.
    const initial = window.innerWidth < MOBILE_BREAKPOINT;
    if (isMobile !== initial) setIsMobile(initial);
    
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return isMobile
}
