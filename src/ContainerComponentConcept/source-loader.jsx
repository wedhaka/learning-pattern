import axios from "axios";
import React, { useEffect, useState } from "react"

export const SourceLoader = ({resourceURL, resoruceName, children}) => {
    
    const [ resource, setResource ] = useState(null);
    
    useEffect(() => {
        (async() => {
            const response = await axios.get(resourceURL)
            setResource(response.data);
        })()
    }, [resourceURL])

    return (
        <>
            {
                React.Children.map(children, child => {
                    if(React.isValidElement(child)) {
                        return React.cloneElement(child, {[resoruceName]: resource})
                    }
                    return child;
                })
            }
        </>
    )
}