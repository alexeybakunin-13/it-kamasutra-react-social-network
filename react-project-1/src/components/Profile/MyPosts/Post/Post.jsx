import React from 'react';
import s from './Post.module.css';

const Post = (props) => {

	let count = 0

    return (	
		<div className={s.item}>
			<img src='https://avatars.mds.yandex.net/i?id=3c28e2e93f4b33d67cbb1d50e959eee2ea9f0aac-16333491-images-thumbs&n=13' alt='Здесь должна быть аватарка'></img>
			
			{props.message}

			<div>
				<button>Like</button> {props.likesCount} 
			</div>
			
		</div>
    )

}

export default Post