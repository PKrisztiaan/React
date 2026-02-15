import { useState, useEffect } from 'react'


function Task({title, text}){
    return<>
    <section>
        <h2>{title}</h2>
        <p>{text}</p>
    </section>
    </>
}

export default Task