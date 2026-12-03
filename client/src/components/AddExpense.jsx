import { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router';
import { addExpense } from '../api';
import ShowError from './ShowError';

export default function AddExpense() {
    const { groupId, members } = useOutletContext();
    const [amountText, setAmountText] = useState('');
    const [formData, setFormData] = useState({});
    const [error, setError] = useState();
    const [formSubmitClicked, setFormSubmitClicked] = useState(false);
    const navigate = useNavigate();

    function createPaidByOptions() {
        return members.map((m) => {
            return (
                <option value={m} key={m}>
                    {m}
                </option>
            );
        });
    }

    function handleFormSubmit(e) {
        e.preventDefault();

        const amt = Number(amountText);

        if (Number.isNaN(amt)) {
            return setError('Amount Error: Please Enter a valid amount');
        }
        if (amt < 0.01) {
            return setError(
                'Amount Error: Please Enter an amount of at least 0.01',
            );
        }

        setFormSubmitClicked(true);

        const expense = amountText
            ? { ...formData, amountPaise: Math.round(Number(amountText) * 100) }
            : formData;
        uploadExpense(expense);
    }

    function uploadExpense(expense) {
        setError();

        async function postExpense(expense) {
            try {
                const res = await addExpense(groupId, expense);
                if (res.ok) {
                    navigate(`/g/${groupId}`);
                }
            } catch (err) {
                setError(err.message);
                setFormSubmitClicked(false);
            }
        }
        postExpense(expense);
    }

    return (
        <>
            {error && <ShowError errorMessage={error} />}
            <h1>Add Expense</h1>
            <form onSubmit={handleFormSubmit} onChange={() => setError()}>
                <label>
                    Payer:*{' '}
                    <select
                        name="paidBy"
                        required
                        defaultValue=""
                        value={formData.paidBy}
                        title="Select A Member"
                        onChange={(e) => {
                            setFormData((prev) => {
                                if (!e.target.value) {
                                    const { paidBy, ...rest } = prev;
                                    return rest;
                                }
                                return {
                                    ...prev,
                                    paidBy: e.target.value,
                                };
                            });
                        }}
                    >
                        <option value="" disabled>
                            Select A Member
                        </option>
                        {createPaidByOptions()}
                    </select>
                </label>

                <br />

                <label>
                    Amount:* {`\u20B9`}
                    <input
                        type="text"
                        name="amountPaise"
                        inputMode="decimal"
                        pattern="^\d*(\.\d{0,2})?$"
                        required
                        value={amountText}
                        placeholder="123456.78"
                        onChange={(e) => {
                            setAmountText(() => {
                                if (!e.target.value) {
                                    return '';
                                }
                                return e.target.value;
                            });
                        }}
                    />
                </label>

                <br />

                <label style={{ display: 'flex' }}>
                    Description:{' '}
                    <textarea
                        name="description"
                        rows="2"
                        value={formData.description}
                        placeholder="For Bedroom"
                        onChange={(e) => {
                            setFormData((prev) => {
                                if (!e.target.value) {
                                    const { description, ...rest } = prev;
                                    return rest;
                                }

                                return {
                                    ...prev,
                                    description: e.target.value,
                                };
                            });
                        }}
                    ></textarea>
                </label>

                <br />

                <label>
                    Date:{' '}
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={(e) => {
                            setFormData((prev) => {
                                if (!e.target.value) {
                                    const { date, ...rest } = prev;
                                    return rest;
                                }
                                return {
                                    ...prev,
                                    date: e.target.value,
                                };
                            });
                        }}
                    />
                </label>

                <br />

                <button type="submit" disabled={formSubmitClicked}>
                    Submit
                </button>
            </form>
        </>
    );
}
