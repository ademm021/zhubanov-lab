import React, {useState} from 'react';
import './authorization.css'
import Input from "../../utils/input/Input";
import {useDispatch} from "react-redux";
import {login} from "../../actions/user";

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const dispatch = useDispatch()

    return (
        <form className='authorization' onSubmit={event => { event.preventDefault(); dispatch(login(email, password)); }}>
            <div className="authorization__header">С возвращением 👋</div><p className="auth-description">Войдите, чтобы продолжить работу с материалами.</p>
            <label className="field-label">Электронная почта<Input value={email} setValue={setEmail} type="email" placeholder="name@example.com" required autoComplete="email"/></label>
            <label className="field-label">Пароль<Input value={password} setValue={setPassword} type="password" placeholder="От 3 до 12 символов" required minLength={3} maxLength={12} autoComplete="current-password"/></label>
            <button className="authorization__btn" type="submit">Войти в пространство <span>↗</span></button>
            <div className="auth-footnote">ZHUBANOV CLOUD · ВАШИ ЗНАНИЯ РЯДОМ</div>
        </form>
    );
};

export default Login;
