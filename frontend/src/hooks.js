import axios from "axios";
import {useEffect, useState} from "react";

const useFetchUsers = (url) => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        // const fetchData = async () => {
        //     setIsError(false);
        //     setIsLoading(true);
        //     try {
        //         const result = await axios(
        //             {
        //                 method: 'get',
        //                 url: url,
        //                 headers: {
        //                     'Accept': 'application/json; indent=4',
        //                     'Authorization': 'Basic YWRtaW46UmVub24zMDM='
        //                 }
        //             },
        //         );
        //         setData(result.data);
        //     } catch (error) {
        //         setIsError(true);
        //     }
        //     setIsLoading(false);
        // };
        // fetchData();

        setIsError(false);
        setIsLoading(true);

        axios({
            method: 'get',
            url: url,
            headers: {
                'Accept': 'application/json; indent=4',
                'Authorization': 'Basic YWRtaW46UmVub24zMDM='
            }
        })
            .then(result => setData(result.data))
            .catch(error => setIsError(true))
            .then(() => setIsLoading(false))
    }, []);

    return [data, isLoading, isError];
}

export {useFetchUsers}