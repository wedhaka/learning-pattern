import axios from "axios";
import React, { useEffect, useState } from "react"

export const DataSource = ({getData = () => {}, sourceName, children}) => {
    
    const [ source, setSource ] = useState(null);
    
    useEffect(() => {
        (async() => {
            const data = await getData(); // axios.get("https://api.restful-api.dev/objects")
            console.log(data, 'data')
            setSource(data);
        })()
    }, [getData])

    console.log(source, 'sour')

    return (
        <>
            {
                React.Children.map(children, child => {
                    if(React.isValidElement(child)) {
                        return React.cloneElement(child, { [sourceName]: source })
                    }

                    return child;
                })
            }
        </>
    )
}