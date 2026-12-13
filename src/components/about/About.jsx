import React from 'react';
import './About.css';
import Image from '../../assets/avatar-2.svg';
import AboutBox from './AboutBox';

const skills = [
    'Java', 'Kotlin', 'Python', 'JavaScript', 'TypeScript', 'React', 'Node.js',
    'JSP/Servlet', 'Spring', 'Jex', 'jQuery', 'HTML/CSS', 'Struts2', 'JPA',
    'AxBoot', 'Android', 'Dagger', 'Hilt', 'DataBinding', 'Coroutine', 'Appium',
    'Oracle', 'MySQL', 'MSSQL', 'HIRDB', 'DB2', 'AWS', 'Azure', 'Jenkins',
    'Git', 'GitHub', 'SVN', 'SourceTree', 'Silhouette', 'Sparrow', 'Jira',
    'Confluence', 'Teams', 'Slack', 'Dooray', 'Flow', 'Redmine', 'ServiceNow',
    'Salesforce', 'IntelliJ', 'Eclipse', 'Android Studio', 'VS Code',
    'IBM WebSphere Studio', 'Embarcadero RAD Studio', 'Swing', 'Dia',
];

const About = () => (
    <section className="about container section" id="about">
        <h2 className="section__title">소개</h2>
        <div className="about__container grid">
            <img src={Image} alt="이재화 프로필 일러스트" className="about__img" />
            <div className="about__data grid">
                <div className="about__info">
                    <p className="about__description">
                        안녕하세요. 웹·앱 개발과 프로젝트 관리 경험을 가진 이재화입니다. 일본에서 약 6년 9개월간 금융, 보험, 연금, 전력, 통신, 유통 분야의 시스템 개발과 운영을 경험했고, 이후 국내 유통 및 금융 프로젝트에서 개발, 아키텍처, PMO 역할을 맡았습니다. 현재는 아이엠뱅크에서 스마트뱅킹·인터넷뱅킹 시스템 운영과 마이데이터 및 신규 서비스 개발을 담당하고 있습니다.
                    </p>
                    <h3 className="skills__name">기술 스택</h3>
                    <ul className="about__list">
                        {skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                    <h3 className="skills__name">학력</h3>
                    <p className="about__description">영남이공대학교 컴퓨터계열 시스템프로그래밍 전공 · 2011–2016<br />대구도원고등학교 인문계열 · 2008–2011</p>
                    <h3 className="skills__name">관심사</h3>
                    <p className="about__description">게임, 영화, 드라이브, 당구, 클레이 사격</p>
                    <a className="btn" href={`${process.env.PUBLIC_URL}/세부_경력기술서_이재화.pdf`} download>
                        경력기술서 다운로드
                    </a>
                </div>
            </div>
        </div>
        <AboutBox />
    </section>
);

export default About;
