import React from 'react'; 
import s from './Header.module.css';

const Header = () => {
    return (
        <header className={s.header}>
        	<img src='https://avatars.mds.yandex.net/i?id=78ff73bf6ccb9bfb7cef606cec7aa646f9bf20d3-8162448-images-thumbs&n=13' alt='Здесь должен быть логотип'></img>
        </header>
    )
}

export default Header