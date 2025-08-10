import { createSlice, createAction } from '@reduxjs/toolkit';


const initialState = {
    users: [
        {
            id: 1,
            name: 'Петро Бампер',
            email: 'bamper95@gmail.com',
            phone: '+38 050 526 75 12',
            age: 30,
            address: 'вул.Гарна, буд.52, кв.6, м.Харків, Україна',
            job: 'Software Engineer'
        },
        {
            id: 2,
            name: 'Валентина Ішаківна',
            email: 'valentina_ve4no_17@gmail.com',
            phone: '+38 093 526 75 12',
            age: 25,
            address: 'вул.Молода, буд.52, кв.6, м.Полтава, Україна',
            job: 'Data Scientist'
        },
        {
            id: 3,
            name: 'Юрій Котигорошок',
            email: 'yrii_kot@gmail.com',
            phone: '+38 098 526 75 12',
            age: 35,
            address: 'вул.Весела, буд.52, кв.6, м.Суми, Україна',
            job: 'Product Manager'
        },
    ],
    selectedUser: null,
    loading: false,
    error: null
};
export const fetchUsersRequested = createAction('user/fetchUsersRequested');

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setSelectedUser(state, action) {
            state.selectedUser = action.payload;
        },
        setUsers(state, action) {
            state.users = action.payload;
        },
        setLoading(state, action) { 
            state.loading = action.payload; 
        },   
        setError(state, action) { 
            state.error = action.payload; 
        },
    },
});

export const { setSelectedUser, setUsers, setLoading, setError } = userSlice.actions;
export default userSlice.reducer;

