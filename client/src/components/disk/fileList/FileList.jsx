import React from 'react';
import './fileList.css'
import {useSelector} from "react-redux";
import File from "./file/File";

const FileList = () => {

    const files = useSelector(state => state.files.files).map(file => <File key={file._id} file={file}/>)

    return (
        <div className='filelist'>
            <div className="filelist__header">
                <div className="filelist__name">Название</div>
                <div className="filelist__date">Дата</div>
                <div className="filelist__size">Размер</div>
            </div>
            {files.length ? files : <div className="empty-disk"><span aria-hidden="true">▱</span><h3>Здесь начнётся ваша коллекция знаний</h3><p>Создайте первую папку для лекций, заданий или проектов.</p></div>}
        </div>
    );
};

export default FileList;
