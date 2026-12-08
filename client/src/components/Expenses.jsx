import useGetData from '../hooks/useGetData';
import { useOutletContext, useSearchParams } from 'react-router';
import { getExpenses, updateExpense } from '../api';
import FetchingPage from './FetchingPage';
import ShowError from './ShowError';
import { deleteExpense } from '../api';
import { useState } from 'react';
import ExpenseForm from './ExpenseForm';

export default function Expenses() {
    const { groupId, members } = useOutletContext();

    const [deleteClicked, setDeleteClicked] = useState(false);

    const { data, error, pageLoaded, refetch } = useGetData(
        groupId,
        getExpenses,
    );

    const [searchParams, setSearchParams] = useSearchParams();
    const paidBy = searchParams.get('paidBy');

    const [showFormExpId, setShowFormExpId] = useState();
    const [editSubmitClicked, setEditSubmitClicked] = useState(false);

    const [err, setErr] = useState();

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
            return;
        }

        setDeleteClicked(true);

        try {
            await deleteExpense(groupId, expenseId);
        } catch (err) {
            alert(err.message);
        } finally {
            setDeleteClicked(false);
        }
        refetch();
    }

    async function editExpense(expense) {
        try {
            await updateExpense(groupId, showFormExpId, expense);
            setShowFormExpId();
            refetch();
        } catch (error_error) {
            setErr(error_error.message);
        }
        setEditSubmitClicked(false);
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

            const dateForInput = new Intl.DateTimeFormat('en-CA').format(
                new Date(d.date),
            );

            return (
                <li key={d._id} className="expenses-item">
                    &#8377;{(d.amountPaise / 100).toFixed(2)} was paid by{' '}
                    {d.paidBy} {d.description && `for ${d.description}`} on{' '}
                    {formattedDate}.
                    <div className="expenses-buttons">
                        <button
                            className='expenses-buttons-delete'
                            onClick={() => {
                                delExpense(d._id);
                            }}
                            disabled={deleteClicked}
                        >
                            Delete Expense
                        </button>
                        <button
                            onClick={() => {
                                setShowFormExpId(d._id);
                                setErr();
                            }}
                        >
                            Edit Expense
                        </button>
                    </div>
                    {d._id === showFormExpId && (
                        <ExpenseForm
                            members={members}
                            errorObj={{ error: err, setError: setErr }}
                            initialData={{
                                paidBy: d.paidBy,
                                amountText: String(
                                    (d.amountPaise / 100).toFixed(2),
                                ),
                                description: d.description,
                                date: dateForInput,
                            }}
                            formSubmitClickedObj={{
                                formSubmitClicked: editSubmitClicked,
                                setFormSubmitClicked: setEditSubmitClicked,
                            }}
                            cancelForm={() => setShowFormExpId()}
                            submitFunc={editExpense}
                        />
                    )}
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
            <div className="expenses">
                <h2>Expenses: </h2>

                <div className="expenses-filter">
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
                </div>

                <div className="expenses-list">
                    {data.length === 0 ? (
                        <p>No Group Expenses To Show</p>
                    ) : visibleExpenses.length > 0 ? (
                        <ul>{getExpenseElements()}</ul>
                    ) : (
                        <p>No Expenses paid by {paidBy}</p>
                    )}
                </div>
            </div>
        </>
    );
}
