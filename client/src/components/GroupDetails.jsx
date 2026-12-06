import { useParams, Outlet, NavLink } from 'react-router';
import { useState, useEffect } from 'react';
import { getGroup } from '../api';
import ShowError from './ShowError';
import CopyButton from './CopyButton';

export default function GroupDetails() {
    const [pageLoaded, setPageLoaded] = useState(false);
    const [group, setGroup] = useState();
    const [error, setError] = useState();

    const params = useParams();
    const groupId = params.groupId.toLowerCase();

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

    if (!pageLoaded || (group && group.groupId !== groupId)) {
        return (
            <div>
                <p>Fetching Group Info...</p>
            </div>
        );
    }

    if (pageLoaded && !group) {
        return <ShowError errorMessage={error} />;
    }

    return (
        <>
            <div>
                <h1>This is Groups Page</h1>
                <p>
                    Your Group Id: {groupId}{' '}
                    {
                        <CopyButton
                            textToCopy={`${window.location.origin}/g/${groupId}`}
                        />
                    }
                </p>
                <p>Your Group Name: {group.groupName}</p>
            </div>

            <div>
                <NavLink to={`/g/${groupId}`} end>
                    Expenses
                </NavLink>
                <NavLink to={`/g/${groupId}/balances`}>Balances</NavLink>
                <NavLink to={`/g/${groupId}/add-expense`}>Add Expense</NavLink>
            </div>

            <Outlet context={{ groupId: groupId, members: group.members }} />
        </>
    );
}
