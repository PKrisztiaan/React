import { useState, useEffect } from 'react'

function FourthTask({secClass,divClass,imgClass,listClass,itemClass}) {
    const [image, setImage] = useState("")
    const [items, setItems] = useState([])

    useEffect(() => {
        Load()
    }, [])

    async function Load() {
        const response = await fetch('http://127.1.1.1:3000/negyedik')
        const result = await response.json()
        console.log(result.data)
        setImage(result.data.image)
        setItems(result.data.list)
    }

    return <>
    <section className={secClass}>
            <div className={divClass}>
                {image && <img src={image} alt="Ez egy kép" className={imgClass} />}
                <ol className={listClass}>
                    {items.map((item, index) =><li key={index} className={itemClass}>{item}</li>)}
                </ol>
            </div>
        </section>
    
    </>
        
    
}

export default FourthTask