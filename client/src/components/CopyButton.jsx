import { useState } from 'react';
import ShowError from './ShowError';

export default function CopyButton({ textToCopy }) {
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState();

    async function handleCopy() {
        setError();
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <>
            <button onClick={handleCopy}>
                {copied ? 'Copied!' : 'Copy URL'}
            </button>
            {error && <ShowError errorMessage={error} />}
        </>
    );
}
