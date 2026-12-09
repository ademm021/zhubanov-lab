import React from 'react';
import './input.css'

const Input = (props) => {
    return (
        <input required={props.required} minLength={props.minLength} maxLength={props.maxLength} autoComplete={props.autoComplete} onChange={(event)=> props.setValue(event.target.value)}
               value={props.value}
               type={props.type}
               placeholder={props.placeholder}/>
    );
};

export default Input;
