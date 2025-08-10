import { call, put, takeLatest, delay } from 'redux-saga/effects';
import { fetchUsersRequested, setUsers, setError, setLoading } from './userSlice';


function* mockApiFetchUsers() {
  yield delay(2500); 
  return [
    { 
        id: 5, 
        name: 'Григорій Пательня', 
        email: 'skovoridka@gmail.com', 
        phone: '+38 050 526 75 12', 
        age: 17, 
        address: 'вул.Філософічна, буд.52, кв.6, м.Львів, Україна', 
        job: 'Людина світу' 
    },
  ];
}

function* fetchUsersWorker() {
  try {
    yield put(setLoading(true));
    const data = yield call(mockApiFetchUsers);
    yield put(setUsers(data));
    yield put(setError(null));
  } catch (e) {
    yield put(setError(e?.message ?? 'Сталася помилка'));
  } finally {
    yield put(setLoading(false));
  }
}

export default function* userSaga() {
  yield takeLatest(fetchUsersRequested.type, fetchUsersWorker);
}
