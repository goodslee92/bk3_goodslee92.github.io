import React from 'react';
import { RiFireLine, RiGlobalLine, RiStackLine, RiGroupLine } from 'react-icons/ri';

const facts = [
    { Icon: RiFireLine, value: '10년+', label: '개발·IT 경력' },
    { Icon: RiGlobalLine, value: '6년 9개월', label: '일본 근무 경험' },
    { Icon: RiStackLine, value: '6개+', label: '산업 분야 경험' },
    { Icon: RiGroupLine, value: '3가지', label: '개발 · 아키텍처 · PMO' },
];

const AboutBox = () => (
    <div className="about__boxes grid">
        {facts.map(({ Icon, value, label }) => (
            <div className="about__box" key={label}>
                <Icon className="about__icon" />
                <div>
                    <h3 className="about__title">{value}</h3>
                    <span className="about__subtitle">{label}</span>
                </div>
            </div>
        ))}
    </div>
);

export default AboutBox;
