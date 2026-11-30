import { useParams, useOutlet, Outlet } from 'react-router';
import { useState, useEffect } from 'react';
import { getGroup } from '../api';
import ShowError from './ShowError';

export default function GroupDetails() {
    const [pageLoaded, setPageLoaded] = useState(false);
    const [group, setGroup] = useState();
    const [error, setError] = useState();

    const params = useParams();
    const { groupId } = params;

    useEffect(() => {
        setGroup();
        setError();
        setPageLoaded(false);
        let isCurrent = true;
        async function fetchGroup() {
            let data;
            try {
                data = await getGroup(groupId);
                if (isCurrent) {
                    setGroup(data);
                    setPageLoaded(true);
                }
            } catch (error) {
                if (isCurrent) {
                    setPageLoaded(true);
                    setError(error.message);
                }
            }
        }
        fetchGroup();

        return () => {
            isCurrent = false;
        };
    }, [groupId]);

    console.log(pageLoaded);
    if (!pageLoaded)
        return (
            <div>
                <p>Fetching Group Info...</p>
                {/* {error && <ShowError errorMessage={error} />} */}
            </div>
        );

    if (pageLoaded && !group) {
        return <ShowError errorMessage={error} />;
    }

    return (
        <>
            <div>
                <h1>This is Groups Page</h1>
                <p>Your Group Id: {groupId}</p>
                <p>{group.groupName}</p>
            </div>

            {error && <ShowError errorMessage={error} />}
        </>
    );
}
