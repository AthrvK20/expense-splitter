import { useState } from 'react';
import { useNavigate } from 'react-router';
import ShowError from './ShowError';

export default function NavigateToGroup() {
    const [error, setError] = useState();

    const navigate = useNavigate();

    function handleURL(e) {
        e.preventDefault();
        setError();

        const formData = new FormData(e.target);
        const url = formData.get('url')?.trim().toLowerCase();

        const uuidV4Regex =
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

        let newURL;

        if (!url) return setError('Please Enter a Valid URL');

        if (url.startsWith('http://') || url.startsWith('https://')) {
            try {
                newURL = new URL(url);
            } catch (err) {
                return setError('Invalid URL');
            }

            const pathArr = newURL.pathname.split('/').filter((v) => v);

            if (pathArr[0] !== 'g') return setError('Invalid Group Link');

            if (!uuidV4Regex.test(pathArr[1])) {
                return setError('Invalid GroupId');
            }

            return navigate(`/g/${pathArr[1]}`);
        }

        if (!uuidV4Regex.test(url)) {
            return setError('Invalid GroupId');
        }

        return navigate(`/g/${url}`);
    }

    return (
        <>
            {error && <ShowError errorMessage={error} />}
            <form onSubmit={handleURL}>
                <label>
                    Looking for other Group? Enter the ID or Paste the Link:{' '}
                    <input
                        type="text"
                        placeholder="414019a2-b7b7-4ce5-89e0-4659a7cf82e3"
                        name="url"
                        style={{
                            minWidth: '255px',
                            maxWidth: '90%',
                            fieldSizing: 'content',
                        }}
                    />
                    <button type="submit">Navigate</button>
                </label>
            </form>
        </>
    );
}
