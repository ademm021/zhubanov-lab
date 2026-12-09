import axios from 'axios'
import {API_URL} from '../config'
import {addFile, setFiles, setPopupDisplay} from "../reducers/fileReducer";

export function getFiles(dirId) {
    return async dispatch => {
        try {
            const response = await axios.get(`${API_URL}/api/files${dirId ? '?parent='+dirId : ''}`, {
                headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
            })
            dispatch(setFiles(response.data))
        } catch (e) {
            alert(e.response?.data?.message || 'Нет соединения с сервером')
        }
    }
}

export function createDir(dirId, name) {
    return async dispatch => {
        try {
            const response = await axios.post(`${API_URL}/api/files`,{
                name,
                parent: dirId,
                type: 'dir'
            }, {
                headers: {Authorization: `Bearer ${localStorage.getItem('token')}`}
            })
            dispatch(addFile(response.data))
            dispatch(setPopupDisplay('none'))
        } catch (e) {
            alert(e.response?.data?.message || 'Нет соединения с сервером')
        }
    }
}
