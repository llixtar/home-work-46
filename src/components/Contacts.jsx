import React from 'react';
import { useSelector } from 'react-redux';

function Contacts() {
    const selectedUser = useSelector(state => state.user.selectedUser);

    if (!selectedUser) return <p class="contacts">Щоб отримати контакти, оберіть користувача.</p>;

    return (
        <div className="contacts">
            <h2>Контакти користувача</h2>
            <p>Телефон: {selectedUser.phone}</p>
            <p>Email: {selectedUser.email}</p>
        </div>
    );
}

export default Contacts;
