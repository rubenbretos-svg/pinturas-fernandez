import { useState, useEffect } from 'react';
import { SectionId, AppView } from '../types';

export const useNavigation = () => {
    const [activeSection, setActiveSection] = useState<SectionId>(SectionId.Home);
    const [currentView, setCurrentView] = useState<AppView>('landing');

    useEffect(() => {
        if (currentView === 'landing') {
            const handleScroll = () => {
                const sections = [SectionId.Home, SectionId.Services, SectionId.Contact];
                for (const sectionId of sections) {
                    const element = document.getElementById(sectionId);
                    if (element) {
                        const rect = element.getBoundingClientRect();
                        if (rect.top >= -100 && rect.top <= window.innerHeight / 2) {
                            setActiveSection(sectionId as SectionId);
                            break;
                        }
                    }
                }
            };
            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
        }
    }, [currentView]);

    const navigateTo = (view: AppView) => {
        setCurrentView(view);
        window.scrollTo(0, 0);
    };

    return { activeSection, currentView, navigateTo };
};
