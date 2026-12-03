import useGetData from '../hooks/useGetData';
import { useOutletContext, useSearchParams } from 'react-router';
import { getExpenses } from '../api';
import FetchingPage from './FetchingPage';
import ShowError from './ShowError';
import { deleteExpense } from '../api';
import { useState } from 'react';

export default function Expenses() {
    const { groupId, members } = useOutletContext();

    const [deleteClicked, setDeleteClicked] = useState(false);

    const { data, error, pageLoaded, refetch } = useGetData(
        groupId,
        getExpenses,
    );

    const [searchParams, setSearchParams] = useSearchParams();
    const paidBy = searchParams.get('paidBy');

    const visibleExpenses =
        data &&
        (paidBy
            ? data.filter((d) => {
                  return d.paidBy === paidBy;
              })
            : data);

    async function delExpense(expenseId) {
        const result = confirm('Do you want to delete? It"s irreversible!');

        if (!result) {
            setDeleteClicked(false);
            return;
        }

        try {
            await deleteExpense(groupId, expenseId);
        } catch (err) {
            alert(err.message);
        }
        setDeleteClicked(false);
        refetch();
    }

    function getExpenseElements() {
        const expenseElements = visibleExpenses.map((d) => {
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
                    <button
                        onClick={() => {
                            setDeleteClicked(true);
                            delExpense(d._id);
                        }}
                        disabled={deleteClicked}
                    >
                        Delete Expense
                    </button>
                </li>
            );
        });

        return expenseElements;
    }

    function createSortByOptions() {
        return members.map((m) => {
            return (
                <option value={m} key={m}>
                    {m}
                </option>
            );
        });
    }

    function setFilter(e) {
        const params = new URLSearchParams(searchParams);

        if (e.target.value === 'all-members') params.delete('paidBy');
        else params.set('paidBy', e.target.value);

        setSearchParams(params);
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

    if (paidBy && !members.includes(paidBy)) {
        return (
            <>
                <h1>Expenses</h1>
                <ShowError errorMessage={'Member Error: Invalid Member'} />
            </>
        );
    }

    return (
        <>
            <h1>Expenses</h1>

            {data.length > 0 && (
                <label>
                    Filter by payers:{' '}
                    <select
                        name="paidBy"
                        onChange={setFilter}
                        value={paidBy ? paidBy : 'all-members'}
                    >
                        <option value="all-members">Everyone</option>
                        {createSortByOptions()}
                    </select>
                </label>
            )}

            {data.length === 0 ? (
                <p>No Group Expenses To Show</p>
            ) : visibleExpenses.length > 0 ? (
                <ul>{getExpenseElements()}</ul>
            ) : (
                <p>No Expenses paid by {paidBy}</p>
            )}
        </>
    );
}
