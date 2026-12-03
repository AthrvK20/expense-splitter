import { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router';
import { addExpense } from '../api';
import ExpenseForm from './ExpenseForm';

export default function AddExpense() {
    const { groupId, members } = useOutletContext();
    const [formData, setFormData] = useState({});
    const [error, setError] = useState();
    const [formSubmitClicked, setFormSubmitClicked] = useState(false);
    const navigate = useNavigate();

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
            <h1>Add Expense</h1>
            <ExpenseForm
                members={members}
                errorObj={{ error, setError }}
                formDataObj={{ formData, setFormData }}
                formSubmitClickedObj={{
                    formSubmitClicked,
                    setFormSubmitClicked,
                }}
                submitFunc={uploadExpense}
            />
        </>
    );
}
