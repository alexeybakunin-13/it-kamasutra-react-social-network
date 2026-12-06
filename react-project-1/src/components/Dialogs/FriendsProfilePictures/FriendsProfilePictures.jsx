import React from 'react';
import s from './../Dialogs.module.css'

const Pictures = (props) => {
    return (
        <div className={s.pictures}>
            
            <img src={props.picture} alt='аватарка собеседника'></img>
            
        </div>

    )
}

export default Pictures