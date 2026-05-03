import React from 'react';
import Footer from '../Shared/Footer/Footer';
import Header from '../Shared/Header/Header';
import SubHeader from '../Shared/SubHeader';
import './HealthTips.css';

const HealthTips = () => {
    const tips = [
        {
            id: 1,
            title: "Stay Hydrated",
            content: "Drink at least 8 glasses of water daily to maintain good health and prevent dehydration.",
            icon: "💧"
        },
        {
            id: 2,
            title: "Regular Exercise",
            content: "Aim for at least 30 minutes of moderate exercise most days of the week to keep your heart healthy.",
            icon: "🏃‍♂️"
        },
        {
            id: 3,
            title: "Balanced Diet",
            content: "Include plenty of fruits, vegetables, whole grains, and lean proteins in your daily meals.",
            icon: "🥗"
        },
        {
            id: 4,
            title: "Adequate Sleep",
            content: "Get 7-9 hours of quality sleep each night to support your immune system and mental health.",
            icon: "😴"
        },
        {
            id: 5,
            title: "Stress Management",
            content: "Practice mindfulness, meditation, or yoga to reduce stress and improve overall wellbeing.",
            icon: "🧘‍♀️"
        },
        {
            id: 6,
            title: "Regular Check-ups",
            content: "Schedule annual health check-ups and screenings to catch potential issues early.",
            icon: "🏥"
        }
    ];

    return (
        <>
            <Header />
            <SubHeader title="Health Tips" subtitle="Simple steps for a healthier life" />

            <section className="health-tips-section">
                <div className="container">
                    <div className="health-tips-grid">
                        {tips.map((tip) => (
                            <div key={tip.id} className="health-tip-card">
                                <div className="tip-icon">{tip.icon}</div>
                                <h3 className="tip-title">{tip.title}</h3>
                                <p className="tip-content">{tip.content}</p>
                            </div>
                        ))}
                    </div>

                    <div className="health-tips-cta">
                        <h3>Need Personalized Advice?</h3>
                        <p>Consult with our experienced doctors for tailored health recommendations.</p>
                        <a href="/doctors" className="cta-button">Find a Doctor</a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default HealthTips;