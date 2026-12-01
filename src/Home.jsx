import './style/Home.css'
import React from "react";
import { useTranslation } from 'react-i18next';
import LanguageSelector from './components/LanguageSelector';
import Link from './components/Link';

function Home() {
    const { t } = useTranslation();
    return (
        <>
            <header className="Header">
                <div className="links">
                    <Link display={t('mEM')} url={'mailto:deryckdamien@gmail.com'} />
                    <Link display={t('mCV')} url={t('CV')} />
                    <Link display={t('mIN')} url={t('linkedin_link')} />
                    <Link display={t('mX')} url={t('x_link')} />
                    <Link display={t('mGH')} url={t('github_link')} />
                </div>
                <LanguageSelector />
            </header>
            <main className="Layout">
                <div className="HomeContent">
                    <div className='Name'>Damien<br/>de Ryck</div>
                    <div className="position">{t('position')}<Link display="EPFL" url={t('EPFLLink')} /></div>
                    <div className="position">{t('BSA')}<Link display="Blockchain Student Association" url={t('BSALink')}/></div>
                </div>
            </main>
        </>
    );
}

export default Home