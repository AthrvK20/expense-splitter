import { useState } from 'react';
import ShowError from './ShowError';

export default function ExpenseForm({
    members,
    errorObj,
    initialData,
    formSubmitClickedObj,
    cancelForm,
    submitFunc,
}) {
    const [amountText, setAmountText] = useState(initialData?.amountText ?? '');

    const [formData, setFormData] = useState(initialData ?? {});

    const { error, setError } = errorObj;

    const { formSubmitClicked, setFormSubmitClicked } = formSubmitClickedObj;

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

        const { amountText: _, ...toSendExpense } = expense;
        if (initialData && toSendExpense.date === initialData.date) {
            delete toSendExpense.date;
        }
        submitFunc(toSendExpense);
    }

    return (
        <>
            <div className="expense-form">
                <div className='expense-form-error'>{error && <ShowError errorMessage={error} />}</div>
                <form onSubmit={handleFormSubmit} onChange={() => setError()}>
                    <label className="expense-form-paidBy">
                        <p>Payer:* </p>
                        <select
                            name="paidBy"
                            required
                            value={formData?.paidBy ?? ''}
                            title="Select A Member"
                            onChange={(e) => {
                                setFormData((prev) => {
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

                    <label className="expense-form-amount">
                        <p>Amount:* </p>
                        <span>
                            {`\u20B9`}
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
                        </span>
                    </label>

                    <br />

                    <label
                        style={{ display: 'flex' }}
                        className="expense-form-description"
                    >
                        <p>Description: </p>
                        <textarea
                            name="description"
                            rows="2"
                            value={formData?.description ?? ''}
                            placeholder="For Bedroom"
                            onChange={(e) => {
                                setFormData((prev) => {
                                    return {
                                        ...prev,
                                        description: e.target.value,
                                    };
                                });
                            }}
                        ></textarea>
                    </label>

                    <br />

                    <label className="expense-form-date">
                        <p>Date: </p>
                        <input
                            type="date"
                            name="date"
                            value={formData?.date ?? ''}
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

                    <button
                        className="expense-form-submit-button"
                        type="submit"
                        disabled={formSubmitClicked}
                    >
                        Submit
                    </button>

                    {cancelForm && (
                        <button
                            className="expense-form-cancel-button"
                            type="button"
                            onClick={() => {
                                cancelForm();
                                setError();
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>
            </div>
        </>
    );
}
