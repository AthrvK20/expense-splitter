import { useNavigate } from 'react-router';
import { createGroup } from '../api';
import { useState } from 'react';
import ShowError from './ShowError';

export default function Home() {
    const [groupDetails, setGroupDetails] = useState({
        groupName: '',
        members: '',
    });
    const [buttonActive, setButtonActive] = useState(true);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    async function handleCreateGroup(e) {
        e.preventDefault();
        setButtonActive(false);
        setError('');

        let groupName;
        let members;
        let groupId;
        try {
            groupName = validateGroupName(groupDetails.groupName);
            members = validateMembers(groupDetails.members.split('\n'));

            groupId = (await createGroup(groupName, members)).groupId;

            setGroupDetails({ groupName: '', members: '' });

            setButtonActive(true);
            navigate(`/g/${groupId}`);
        } catch (error) {
            setButtonActive(true);
            setError(error.message);
        }
    }

    return (
        <>
            <div className="home-page">
                <form onSubmit={handleCreateGroup} className="home-page-form">
                    <label className="home-page-form-groupName">
                        <span className="home-page-form-groupName-text">
                            Enter Group Name:
                        </span>
                        <input
                            type="text"
                            name="groupName"
                            placeholder="The Goated Spenders"
                            onChange={(e) =>
                                setGroupDetails((prev) => {
                                    return {
                                        ...prev,
                                        groupName: e.target.value,
                                    };
                                })
                            }
                            value={groupDetails.groupName}
                        />
                    </label>
                    <label
                        className="home-page-form-members"
                        style={{ display: 'flex' }}
                    >
                        Enter Members:
                        <textarea
                            name="members"
                            rows="4"
                            placeholder={`Atharva\nBhavana`}
                            onChange={(e) =>
                                setGroupDetails((prev) => {
                                    return {
                                        ...prev,
                                        members: e.target.value,
                                    };
                                })
                            }
                            value={groupDetails.members}
                        ></textarea>
                    </label>
                    <button
                        className="home-page-form-button"
                        type="submit"
                        disabled={!buttonActive}
                    >
                        Submit
                    </button>
                </form>
                {error && <ShowError errorMessage={error} />}
            </div>
        </>
    );
}

function validateGroupName(name) {
    if (typeof name === 'string' && name.trim().length > 0) {
        if (name.trim().length > 200) {
            throw new Error('Group Name Error: ' + 'Group name too big');
        }
        return name.trim();
    } else {
        throw new Error('Group Name Error: ' + 'Group name is not valid');
    }
}

function validateMembers(members) {
    let membersArr;
    if (Array.isArray(members)) {
        membersArr = members
            .map((m) => {
                if (typeof m === 'string') {
                    if (m.trim().length <= 100) return m.trim();
                    else
                        throw new Error(
                            'Members Error: ' + 'Member name too large',
                        );
                } else {
                    throw new Error(
                        'Members Error: ' + 'Member Name is not a String',
                    );
                }
            })
            .filter((m) => {
                return m.length > 0;
            });
    } else {
        throw new Error('Members Error: ' + 'Invalid Members List');
    }

    const membersSet = new Set(membersArr.map((m) => m.toLowerCase()));

    if (membersSet.size === membersArr.length) {
        if (membersArr.length > 1) {
            return membersArr;
        } else {
            throw new Error(
                'Members Error: ' + 'Members length is less than 2',
            );
        }
    } else {
        throw new Error('Members Error: ' + 'Duplicate names');
    }
}
