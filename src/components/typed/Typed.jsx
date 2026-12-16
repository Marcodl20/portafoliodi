import { useEffect, useRef } from "react"
import Typed from "typed.js"

const TypedText = ({
    strings,
    typeSpeed = 50,
    backSpeed = 30,
    loop = true,
    showCursor = true
}) => {
    const el = useRef(null)

    useEffect(() => {
        const typed = new Typed(el.current, {
            strings,
            typeSpeed,
            backSpeed,
            backDelay: 1200,
            loop,
            showCursor,
        })

        return () => {
            typed.destroy()
        }
    }, [strings, typeSpeed, backSpeed, loop, showCursor])

    return <span ref={el} />
}

export default TypedText