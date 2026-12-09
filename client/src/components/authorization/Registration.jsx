import React, {useState} from 'react';
import './authorization.css'
import Input from "../../utils/input/Input";
import {registration} from "../../actions/user";

const Registration = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    return (
        <form className='authorization' onSubmit={event => { event.preventDefault(); registration(email, password); }}>
            <div className="authorization__header">Ваш новый кампус</div><p className="auth-description">Создайте аккаунт и собирайте знания в одном месте.</p>
            <label className="field-label">Электронная почта<Input value={email} setValue={setEmail} type="email" placeholder="name@example.com" required autoComplete="email"/></label>
            <label className="field-label">Пароль<Input value={password} setValue={setPassword} type="password" placeholder="От 3 до 12 символов" required minLength={3} maxLength={12} autoComplete="new-password"/></label>
            <button className="authorization__btn" type="submit">Создать аккаунт <span>↗</span></button>
            <div className="auth-footnote">ZHUBANOV CLOUD · ВАШИ ЗНАНИЯ РЯДОМ</div>
        </form>
    );
};

export default Registration;
