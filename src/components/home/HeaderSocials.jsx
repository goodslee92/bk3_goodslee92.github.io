import React from 'react';
import { FaGithub, FaInstagram } from 'react-icons/fa';

const HeaderSocials = () => (
    <div className='home__socials'>
        <a href='https://github.com/goodslee92' aria-label='GitHub' className='home__social-link' target='_blank' rel='noreferrer'>
            <FaGithub />
        </a>
        <a href='https://www.instagram.com/jh._.zzzz' aria-label='Instagram' className='home__social-link' target='_blank' rel='noreferrer'>
            <FaInstagram />
        </a>
    </div>
);

export default HeaderSocials;
