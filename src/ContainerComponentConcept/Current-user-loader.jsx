import axios from "axios";
import React, { useEffect, useState } from "react"

export const CurrentUserLoader = ({children}) => {
    
    const [ user, setUser ] = useState(null);
    
    useEffect(() => {
        (async() => {
            const response = await axios.get("https://api.restful-api.dev/objects")
            setUser(response.data);
        })()
    }, [])

    return (
        <>
            {
                React.Children.map(children, child => {
                    if(React.isValidElement(child)) {
                        return React.cloneElement(child, {user})
                    }

                    return child;
                })
            }
        </>
    )
}