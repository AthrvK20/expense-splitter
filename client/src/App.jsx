import { Routes, Route, Navigate } from 'react-router';
import Home from './components/Home';
import GroupDetails from './components/GroupDetails';
import NotFoundPage from './components/NotFoundPage';
import Expenses from './components/Expenses';
import Balances from './components/Balances';
import AddExpense from './components/AddExpense';
import NavigateToGroup from './components/NavigateToGroup';

export default function App() {
    return (
        <>
            <div className='navigate-to-group'>
                <NavigateToGroup />
            </div>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/g/:groupId" element={<GroupDetails />}>
                    <Route index element={<Expenses />} />
                    <Route
                        path="expenses"
                        element={<Navigate to=".." replace />}
                    />
                    <Route
                        path="expense"
                        element={<Navigate to=".." replace />}
                    />
                    <Route path="balances" element={<Balances />} />
                    <Route path="add-expense" element={<AddExpense />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </>
    );
}
