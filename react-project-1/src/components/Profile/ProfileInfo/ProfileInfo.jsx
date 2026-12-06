import React from 'react';
import s from './ProfileInfo.module.css'

const ProfileInfo = () => {
    return (
        <div>
			<div>
				<img src='https://avatars.mds.yandex.net/i?id=c2bd046785790be5fbf6d59d148385eb97085300-4401693-images-thumbs&n=13' alt='Здесь должна быть фоновая картинка'></img>
			</div>

			<div className={s.descriptionBlock}>
				<img /*src='https://avatars.mds.yandex.net/i?id=4eb2182b4d49ee3a23b30bfb6e863e80baa66330-10876589-images-thumbs&n=13'*/ alt='Здесь должна быть аватарка'></img>			
			</div>

		</div>
    )
}

export default ProfileInfo