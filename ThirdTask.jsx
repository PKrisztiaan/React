import { useState, useEffect } from 'react'

function ThirdTask() {
    const [text, setText] = useState("Nagyon ")
    const [text2, setText2] = useState("utalom")

    async function Load() {
        const response = await fetch('http://127.1.1.1:3000/harmadik')
        const result = await response.json()
        console.log(result.data)

        setText(result.data[0])
        setText2(result.data[1])
    }

    return <>
    <section>
            <p>{text}</p>
            <p>{text2}</p>
            <button onClick={Load}>Betöltés</button>
        </section>
    </>
        
    
}
export default ThirdTask