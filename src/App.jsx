import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import UserList from './components/UserList';
import Contacts from './components/Contacts';
import About from './components/About';

function App() {
  return (
    <Provider store={store}>
      <div>
        <h1>ДЗ 46.1. Рефакторинг існуючого Redux Toolkit проекту з використанням асинхронних дій</h1>
        <UserList />
        <About />
        <Contacts />
      </div>
    </Provider>
  );
}

export default App;
