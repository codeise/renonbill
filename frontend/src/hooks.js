import axios from "axios";
import {useEffect, useState} from "react";

const FetchUsers = () => {
    const [data, setData] = useState([]);
    const [url, setUrl] = useState(
        'http://127.0.0.1:8000/api/users/',
    );
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {

        const fetchData = async () => {
            setIsError(false);
            setIsLoading(true);
            try {
                const result = await axios(
                    {
                        method: 'get',
                        url: 'http://127.0.0.1:8000/api/users/',
                        headers: {
                            'Accept': 'application/json; indent=4',
                            'Authorization': 'Basic YWRtaW46UmVub24zMDM='
                        }
                    },
                );
                console.log(result.data)
                setData(result.data);
            } catch (error) {
                setIsError(true);
            }
            setIsLoading(false);
        };
        fetchData();
    }, [url]);

    return [{data, isLoading, isError}, setUrl];
}

export {FetchUsers}