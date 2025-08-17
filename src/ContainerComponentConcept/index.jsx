import axios from "axios"
import { DataSource } from "./component/data-source"
import { UserInfo } from "./component/user-info"
import { UserLoader } from "./component/user-loader"
import { CurrentUserLoader } from "./Current-user-loader"
import { SourceLoader } from "./source-loader"
import { DataSourceWithRender } from "./data-resource-with-render";


const fetchData = async(url) => {
    const response = await axios.get(url)
    return response.data;
}

const getDataFromLocalStorage = (key) => () => {
    return localStorage.getItem(key)
}

const Message = ({msg}) => <h1>{msg} aa</h1>;

export const ContainerComponentConcept = () => {
    
    return (
        <>
            {/* <CurrentUserLoader>
                <UserInfo></UserInfo>
            </CurrentUserLoader> */}

            {/* <UserLoader userId={"7"}>
                <UserInfo></UserInfo>
            </UserLoader> */}

            {/* <SourceLoader resoruceName={'user'} resourceURL={'https://api.restful-api.dev/objects'}>
                <UserInfo></UserInfo>
            </SourceLoader> */}

            {/* <DataSource 
                resoruceName={'user'} 
                getData={async () => {
                    const response = await axios.get("https://api.restful-api.dev/objects")
                    return response.data;
                }}>
                <UserInfo></UserInfo>
            </DataSource> */}

            {/* <DataSourceWithRender 
                getData={async () => fetchData("https://api.restful-api.dev/objects")}
                render={(resource) => <UserInfo user={resource} />}
                >
            </DataSourceWithRender> */}

            <DataSource 
                getData={() => getDataFromLocalStorage('user')}
                sourceName={'msg'} 
                >
                <Message></Message>
            </DataSource>
        </>
    )
}