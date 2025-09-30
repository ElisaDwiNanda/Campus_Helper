import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

interface Recommendation {
    title: string;
    description: string;
    illustration: string;
}

const initialRecommendations: Recommendation[] = [
    {
        title: "Generating smart recommendations...",
        description: "Please wait while we tailor some tips just for you.",
        illustration: "✨"
    }
];

const RecommendationCarousel: React.FC = () => {
    const [recommendations, setRecommendations] = useState<Recommendation[]>(initialRecommendations);
    const [activeIndex, setActiveIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchRecommendations = async () => {
        setLoading(true);
        setActiveIndex(0);
        setRecommendations(initialRecommendations);
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

            const prompt = "Berikan saya 3 tips atau rekomendasi singkat yang relevan untuk seorang mahasiswa hari ini. Fokus pada produktivitas, manajemen waktu, atau kesehatan. Buat dalam format array JSON. Setiap objek dalam array harus memiliki key: 'title', 'description', dan 'illustration' (satu emoji).";
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                title: { type: Type.STRING },
                                description: { type: Type.STRING },
                                illustration: { type: Type.STRING }
                            },
                            required: ["title", "description", "illustration"]
                        }
                    }
                }
            });

            const jsonString = response.text;
            const newRecommendations = JSON.parse(jsonString) as Recommendation[];

            if (Array.isArray(newRecommendations) && newRecommendations.length > 0) {
                setRecommendations(newRecommendations);
            } else {
                throw new Error("Invalid format from API");
            }
        } catch (error) {
            console.error("Error fetching recommendations from Gemini API:", error);
            setRecommendations([{ title: "Error", description: "Failed to load recommendations.", illustration: "😢" }]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecommendations();
    }, []);

    useEffect(() => {
        if (recommendations.length > 1 && !loading) {
            const interval = setInterval(() => {
                setActiveIndex((prevIndex) => (prevIndex + 1) % recommendations.length);
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [recommendations, loading]);

    const activeRecommendation = recommendations[activeIndex];

    if (!activeRecommendation) {
        return null; 
    }

    return (
        <section className="bg-white p-6 rounded-xl shadow-sm mb-8 overflow-hidden relative min-h-[200px]">
            <div className="flex justify-between items-center">
                <div className="flex-1 pr-4">
                    <h2 className="text-xl font-bold">{activeRecommendation.title}</h2>
                    <p className="text-slate-500 mt-1">{activeRecommendation.description}</p>
                    <button 
                        onClick={fetchRecommendations} 
                        disabled={loading}
                        className="mt-4 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-200 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Thinking...' : 'Get New Tips'}
                    </button>
                </div>
                <div className="w-32 h-32 bg-indigo-100 rounded-lg flex items-center justify-center text-5xl flex-shrink-0">
                    {activeRecommendation.illustration}
                </div>
            </div>

            {recommendations.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex justify-center gap-2">
                    {recommendations.map((_, index) => (
                        <button 
                            key={index} 
                            onClick={() => setActiveIndex(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-colors ${activeIndex === index ? 'bg-indigo-600' : 'bg-slate-200 hover:bg-slate-400'}`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default RecommendationCarousel;
