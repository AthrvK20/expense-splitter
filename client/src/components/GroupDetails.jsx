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
        return (
            <div className="group-page-non-group">
                <ShowError errorMessage={error} />
            </div>
        );
    }

    return (
        <>
            <div className="group-page">
                <div className="group-page-header">
                    <h1>Groups Page</h1>
                    <div className="group-page-header-groupId">
                        <p>
                            <b>Your Group Id: </b> {groupId}{' '}
                        </p>
                        {
                            <CopyButton
                                textToCopy={`${window.location.origin}/g/${groupId}`}
                            />
                        }
                    </div>
                    <div className="group-page-header-groupName">
                        <p>
                            <b>Your Group Name: </b> {group.groupName}
                        </p>
                    </div>
                </div>

                <div className="group-page-navlinks">
                    <NavLink
                        className="group-page-navigation-link"
                        to={`/g/${groupId}`}
                        end
                    >
                        Expenses
                    </NavLink>
                    <NavLink
                        className="group-page-navigation-link"
                        to={`/g/${groupId}/balances`}
                    >
                        Balances
                    </NavLink>
                    <NavLink
                        className="group-page-navigation-link"
                        to={`/g/${groupId}/add-expense`}
                    >
                        Add Expense
                    </NavLink>
                </div>

                <Outlet
                    context={{ groupId: groupId, members: group.members }}
                />
            </div>
        </>
    );
}
