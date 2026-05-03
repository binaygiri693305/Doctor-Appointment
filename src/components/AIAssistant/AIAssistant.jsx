import React, { useState } from 'react';
import Footer from '../Shared/Footer/Footer';
import Header from '../Shared/Header/Header';
import SubHeader from '../Shared/SubHeader';
import { getBaseUrl } from '../../helpers/config/envConfig';
import './AIAssistant.css';

const AIAssistant = () => {
    const [symptoms, setSymptoms] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!symptoms.trim()) return;

        setLoading(true);
        setError('');
        setResponse('');

        try {
            const res = await fetch(`${getBaseUrl()}/ai/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: symptoms }),
            });
            const data = await res.json();

            if (!res.ok) {
                throw new Error(data?.message || 'Unable to get AI response');
            }

            setResponse(data?.data?.response || 'Sorry, I could not generate advice. Please try again later.');
        } catch (err) {
            setError('Unable to reach AI service. Please check your connection or contact support.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Header />
            <SubHeader title="AI Health Assistant" subtitle="Get preliminary health insights powered by AI" />

            <section className="ai-assistant-section">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="ai-assistant-card">
                                <h3>Describe Your Symptoms</h3>
                                <p className="ai-disclaimer">
                                    <strong>Disclaimer:</strong> This AI assistant provides general information only and is not a substitute for professional medical advice, diagnosis, or treatment.
                                </p>

                                <form onSubmit={handleSubmit} className="ai-form">
                                    <div className="form-group">
                                        <label htmlFor="symptoms">Please describe your symptoms in detail:</label>
                                        <textarea
                                            id="symptoms"
                                            value={symptoms}
                                            onChange={(e) => setSymptoms(e.target.value)}
                                            placeholder="e.g., I have been experiencing headache, nausea, and fatigue for the past 3 days..."
                                            rows="6"
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="ai-submit-btn" disabled={loading}>
                                        {loading ? 'Analyzing...' : 'Get AI Insights'}
                                    </button>
                                </form>

                                {error && <div className="ai-error-message">{error}</div>}

                                {response && (
                                    <div className="ai-response">
                                        <h4>AI Response:</h4>
                                        <div className="response-content">
                                            {response}
                                        </div>
                                        <div className="response-actions">
                                            <button className="book-appointment-btn">
                                                Book Appointment
                                            </button>
                                            <button className="emergency-btn">
                                                Emergency: +91 9763928234
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
};

export default AIAssistant;