import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchUserList,

} from "../reducers/userReducer";
import axios from "axios";

const getUserListApi = async() => {
  
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/todos");
    console.log(response);
    return response.data
    
  } catch (error) {
    console.log("error",error)
  }
};



// eslint-disable-next-line @typescript-eslint/no-explicit-any
function* userListgetGeneratorFun(): any {
  try {
    const userListData = yield call(getUserListApi);
    yield put(fetchUserList(userListData));
  } catch (error) {
    console.log("error", error);
  }
}

function* userDataSaga() {
  yield takeEvery("USER_LIST_DISPLAY", userListgetGeneratorFun);
}
export default userDataSaga