import React, {useEffect} from 'react';
import Navbar from "./navbar/Navbar";
import './app.css'
import './zhubanov.css'
import {BrowserRouter, Redirect, Route, Switch} from "react-router-dom";
import Registration from "./authorization/Registration";
import Login from "./authorization/Login";
import {useDispatch, useSelector} from "react-redux";
import {auth} from "../actions/user";
import Disk from "./disk/Disk";
import Profile from "./profile/Profile";

function App() {
    const isAuth = useSelector(state => state.user.isAuth)
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(auth())
    }, [])


    return (
        <BrowserRouter>
            <div className='app'>
                <Navbar/>
                <div className="workspace">
                    <header className="workspace-top">
                        <span>Облачное хранилище / <strong>Кампус</strong></span>
                        <span className="campus-badge"><i/> Zhubanov University</span>
                    </header>
                    <div className="wrap">
                        <section className="university-intro">
                            <div className="university-eyebrow"><span/> МЕСТО ДЛЯ ВАШИХ ИДЕЙ</div>
                            <h1>Всё начинается<br/>с <em>ваших знаний.</em><span className="hero-asterisk" aria-hidden="true">✳</span></h1>
                            <p>Лекции, проекты и открытия — в одном месте.<br/>Ваше личное пространство в Zhubanov University.</p>
                            <div className="hero-tags"><span>01 / Учитесь</span><span>02 / Сохраняйте</span><span>03 / Создавайте</span></div>
                        </section>
                        {!isAuth ?
                            <Switch>
                                <Route path="/registration" component={Registration}/>
                                <Route path="/login" component={Login}/>
                                <Redirect to='/login'/>
                            </Switch>
                            :
                            <Switch>
                                <Route exact path="/" component={Disk}/>
                                <Route path="/profile" component={Profile}/>
                                <Redirect to="/"/>
                            </Switch>
                        }
                    </div>
                    <footer className="university-footer"><span>Университет имени К. Жубанова</span><span>Учебный проект · Облачное хранилище</span></footer>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
