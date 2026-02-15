import { useState, useEffect } from 'react'

function SecTask({src, alt})
{
    const [isVisible, setIsVisible] = useState(false)

    return <>
        <section>
            {isVisible && <img src={src} alt={alt} />}
            {!isVisible ? <button onClick={() => setIsVisible(true)}>Megjelenítés</button> : <button onClick={() => setIsVisible(false)}>Elrejtés</button>}
        </section>
    </>
}

export default SecTask