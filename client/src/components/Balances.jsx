import useGetData from '../hooks/useGetData';
import { getBalances } from '../api';
import { useOutletContext } from 'react-router';
import FetchingPage from './FetchingPage';
import ShowError from './ShowError';

export default function Balances() {
    const { groupId } = useOutletContext();
    const { data, error, pageLoaded } = useGetData(groupId, getBalances);

    function getBalancesTable() {
        return data.map((d) => {
            return (
                <tr key={d.member}>
                    <td>{d.member}</td>
                    <td className={`balances-td ${d.balance > 0 ? 'red' : 'green'}`}>{`\u20B9${(d.paid / 100).toFixed(2)}`}</td>
                    <td className={`balances-td ${d.balance > 0 ? 'red' : 'green'}`}>{`\u20B9${(d.share / 100).toFixed(2)}`}</td>
                    <td className={`balances-td ${d.balance > 0 ? 'red' : 'green'}`}>
                        {d.balance > 0
                            ? `Owed \u20B9${Math.abs(d.balance / 100).toFixed(2)}`
                            : d.balance === 0
                              ? 'Settled Up'
                              : `Owes \u20B9${Math.abs(d.balance / 100).toFixed(2)}`}
                    </td>
                </tr>
            );
        });
    }

    if (!pageLoaded) {
        return (
            <>
                <h1>Balances</h1>
                <FetchingPage />
            </>
        );
    }

    if (error) {
        return (
            <>
                <h1>Balances</h1>
                <ShowError errorMessage={error} />
            </>
        );
    }

    return (
        <>
            <div className="balances">
                <h2>Balances: </h2>
                <div className='balances-table-div'>
                    <table className="balances-table">
                        <thead>
                            <tr>
                                <th>Member</th>
                                <th>Amount Spent</th>
                                <th>Share</th>
                                <th>Balance</th>
                            </tr>
                        </thead>
                        <tbody>{getBalancesTable()}</tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
