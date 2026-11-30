import { Routes, Route } from 'react-router';
import Home from './components/Home';
import GroupDetails from './components/GroupDetails';
import NotFoundPage from './components/NotFoundPage';

export default function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/g/:groupId" element={<GroupDetails />}></Route>
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </>
    );
}
