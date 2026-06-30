import { useState } from "react";

function Ai({ onAddSuggestion }) {
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);

    // Mock AI suggestions based on common tasks
    const generateSuggestions = () => {
        setLoading(true);
        
        const aiSuggestions = [
            "Review and respond to emails",
            "Plan tomorrow's schedule",
            "Update project documentation",
            "Code review for team members",
            "Prepare presentation slides",
            "Fix bugs in development",
            "Organize files and documents",
            "Schedule team meeting",
            "Learn new technology",
            "Backup important files"
        ];

        // Simulate API delay
        setTimeout(() => {
            const randomSuggestions = aiSuggestions
                .sort(() => Math.random() - 0.5)
                .slice(0, 4);
            setSuggestions(randomSuggestions);
            setLoading(false);
        }, 500);
    };

    const handleAddSuggestion = (suggestion) => {
        onAddSuggestion(suggestion);
        setSuggestions(suggestions.filter(s => s !== suggestion));
    };

    const handleClearSuggestions = () => {
        setSuggestions([]);
    };

    return (
        <div className="d1">
            <h2>✨ AI Task Suggestions</h2>
            <button id="b1"
                onClick={generateSuggestions} 
                disabled={loading}
                
            >
                {loading ? "🔄 Generating..." : "🚀 Get AI Suggestions"}
            </button>

            {suggestions.length > 0 && (
                <>
                    <div className="d2">
                        <h3>💡 Suggested Tasks:</h3>
                        <ul>
                            {suggestions.map((suggestion, index) => (
                                <li id="l1"
                                    key={index}
                                    
                                >
                                    <span>{suggestion}</span>
                                    <button id="b2"
                                        onClick={() => handleAddSuggestion(suggestion)}
                                    
                                    >
                                        ➕ Add
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <button 
                            onClick={handleClearSuggestions}
                            
                        >
                            🗑️ Clear Suggestions
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Ai;
