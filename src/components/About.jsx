import React from 'react';
import { useSelector } from 'react-redux';

function About() {
    const selectedUser = useSelector(state => state.user.selectedUser);

    if (!selectedUser) return <p class="about">Щоб отримати данні, оберіть користувача.</p>;

    return (
        <div className="about">
            <h2>Про користувача</h2>
            <p>Вік: {selectedUser.age}</p>
            <p>Адреса: {selectedUser.address}</p>
            <p>Професія: {selectedUser.job}</p>
        </div>
    );
}

export default About;
