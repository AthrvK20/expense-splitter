import useGetData from '../hooks/useGetData';
import { useOutletContext } from 'react-router';
import { getExpenses } from '../api';
import FetchingPage from './FetchingPage';
import ShowError from './ShowError';

export default function Expenses() {
    const { groupId } = useOutletContext();

    const { data, error, pageLoaded } = useGetData(groupId, getExpenses);

    function getExpenseElements() {
        const expenseElements = data.map((d) => {
            const formattedDate = new Intl.DateTimeFormat('en-IN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            }).format(new Date(d.date));

            return (
                <li key={d._id}>
                    &#8377;{(d.amountPaise / 100).toFixed(2)} was paid by{' '}
                    {d.paidBy} {d.description && `for ${d.description}`} on{' '}
                    {formattedDate}.
                </li>
            );
        });

        return expenseElements;
    }

    if (!pageLoaded) {
        return (
            <>
                <h1>Expenses</h1>
                <FetchingPage />
            </>
        );
    }

    if (error) {
        return (
            <>
                <h1>Expenses</h1>
                <ShowError errorMessage={error} />
            </>
        );
    }

    return (
        <>
            <h1>Expenses</h1>
            {data && data.length > 0 ? (
                <ul>{getExpenseElements()}</ul>
            ) : (
                <p>No Expenses to Show</p>
            )}
        </>
    );
}
