import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedUser, fetchUsersRequested } from '../userSlice';

const UserList = () => {
    const dispatch = useDispatch();
    const users = useSelector((s) => s.user.users);
    const loading = useSelector((s) => s.user.loading);
    const error = useSelector((s) => s.user.error);

    const handleClick = (user) => dispatch(setSelectedUser(user));
    const refresh = () => {
        dispatch(setSelectedUser(null));       
        dispatch(fetchUsersRequested());        
    };

    useEffect(() => {
        if (!users || users.length === 0) refresh();
    }, []);

    if (loading) return <p>Завантаження…</p>;
    if (error) return <p style={{ color: 'crimson' }}>Помилка: {error}</p>;
    if (!users || users.length === 0) return <p>Користувачі не знайдені.</p>;

    return (
        <div class="users">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>Список користувачів</h2>
                <button onClick={refresh}>Оновити</button>
            </div>

            <ul>
                {users.map((user) => (
                    <li key={user.id} onClick={() => handleClick(user)}>
                        {user.name}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserList;
