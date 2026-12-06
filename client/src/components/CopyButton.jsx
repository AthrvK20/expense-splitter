import { useState } from 'react';

export default function CopyButton({ textToCopy, setError }) {
    const [copied, setCopied] = useState(false);

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch (error) {
            setError(error);
        }
    }

    return (
        <button onClick={handleCopy}>{copied ? 'Copied!' : 'Copy URL'}</button>
    );
}
