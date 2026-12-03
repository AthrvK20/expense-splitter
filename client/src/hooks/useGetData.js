import { useState, useEffect } from 'react';
export default function useGetData(groupId, getFunction) {
    const [data, setData] = useState();
    const [error, setError] = useState();
    const [pageLoaded, setPageLoaded] = useState(false);
    const [count, setCount] = useState(0);

    function refetch() {
        setCount((c) => c + 1);
    }

    useEffect(() => {
        setData();
        setError();
        setPageLoaded(false);
        let isCurrent = true;
        async function getData() {
            try {
                const fetchedData = await getFunction(groupId);
                if (isCurrent) {
                    setData(fetchedData);
                    setPageLoaded(true);
                }
            } catch (err) {
                if (isCurrent) {
                    setError(err.message);
                    setPageLoaded(true);
                }
            }
        }
        getData();

        return () => {
            isCurrent = false;
        };
    }, [groupId, getFunction, count]);

    return { data: data, error: error, pageLoaded: pageLoaded, refetch: refetch };
}
