import React from 'react';
import './navbar.css';
import {NavLink} from 'react-router-dom';
import {useDispatch, useSelector} from 'react-redux';
import {logout} from '../../reducers/userReducer';

export default function Navbar() {
    const isAuth = useSelector(state => state.user.isAuth);
    const dispatch = useDispatch();
    return <aside className="navbar">
        <div className="container">
            <NavLink to="/" className="brand" aria-label="Zhubanov Cloud — главная">
                <div className="university-mark">Z<span>↗</span></div>
                <div className="navbar__header">zhubanov<span>CLOUD CAMPUS</span></div>
            </NavLink>
            <div className="nav-caption">ВАШ ЦИФРОВОЙ КАМПУС</div>
            <nav className="side-nav" aria-label="Основная навигация">
                {isAuth ? <>
                    <NavLink exact to="/" activeClassName="selected"><span>▦</span> Мои материалы <b>↗</b></NavLink>
                    <NavLink to="/profile" activeClassName="selected"><span>○</span> Профиль <b>↗</b></NavLink>
                </> : <>
                    <NavLink to="/login" activeClassName="selected"><span>↗</span> Вход в кампус <b>↗</b></NavLink>
                    <NavLink to="/registration" activeClassName="selected"><span>＋</span> Регистрация</NavLink>
                </>}
            </nav>
            <div className="sidebar-note"><span className="note-symbol">✳</span><h3>Большие идеи.<br/>Одно пространство.</h3><p>Собирайте знания и создавайте то, что будет дальше.</p></div>
            <div className="sidebar-bottom">Университет имени К. Жубанова<span>Актобе, Казахстан</span>{isAuth && <button onClick={() => dispatch(logout())}>Выйти из аккаунта ↗</button>}</div>
        </div>
    </aside>;
}
