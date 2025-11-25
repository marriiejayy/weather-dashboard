import { useState, useRef, useEffect } from 'react';
import { FaRobot, FaUser, FaPaperPlane, FaTimes } from 'react-icons/fa';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your Weather Assistant. I can help you with weather information, forecasts, and answer questions about this dashboard. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    //  user message
    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot response after delay
    setTimeout(() => {
      generateBotResponse(inputMessage);
      setIsTyping(false);
    }, 1000);
  };

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    let response = '';

    // Predefined responses based on user input
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      response = "Hello there! I'm here to help you with weather-related questions. What would you like to know?";
    } else if (message.includes('temperature') || message.includes('temp')) {
      response = "The current temperature is displayed in the main weather card. You can also see the 'feels like' temperature and min/max temperatures for today.";
    } else if (message.includes('forecast') || message.includes('5-day')) {
      response = "The 5-day forecast shows weather predictions for the next 5 days. Each day displays the expected conditions, high and low temperatures.";
    } else if (message.includes('humidity')) {
      response = "Humidity measures how much water vapor is in the air. Higher humidity can make temperatures feel warmer. You can find the current humidity percentage in the weather stats.";
    } else if (message.includes('wind') || message.includes('breeze')) {
      response = "Wind speed is measured in meters per second (m/s). You can see the current wind speed in the weather stats section. Higher values mean stronger winds.";
    } else if (message.includes('pressure')) {
      response = "Atmospheric pressure is measured in hectopascals (hPa). Normal sea-level pressure is about 1013 hPa. Lower pressure often indicates stormy weather.";
    } else if (message.includes('search') || message.includes('city')) {
      response = "You can search for any city's weather using the search bar at the top. Just type the city name and click Search or press Enter.";
    } else if (message.includes('refresh') || message.includes('update')) {
      response = "Click the Refresh button to get the latest weather data for your current location. This fetches real-time information from weather services.";
    } else if (message.includes('thank') || message.includes('thanks')) {
      response = "You're welcome! I'm happy to help. Feel free to ask if you have any other questions about the weather or this dashboard.";
    } else if (message.includes('help')) {
      response = "I can help you understand: temperature, humidity, wind, pressure, forecasts, how to search cities, and how to refresh data. What would you like to know?";
    } else if (message.includes('what can you do') || message.includes('capabilities')) {
      response = "I can explain weather metrics, help you navigate the dashboard, provide information about forecasts, and answer questions about how to use this weather application.";
    } else {
      response = "I'm primarily focused on weather-related questions. I can help you understand the dashboard features, weather metrics, or how to get specific weather information. Could you rephrase your question?";
    }

    const botMessage = {
      id: messages.length + 2,
      text: response,
      sender: 'bot',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hello! I'm your Weather Assistant. I can help you with weather information, forecasts, and answer questions about this dashboard. How can I help you today?",
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <>
      {/* Chat Bot Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
          aria-label="Open chat"
        >
          <FaRobot className="text-xl" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 lg:w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
          {/* Header */}
          <div className="bg-blue-500 text-white p-4 rounded-t-2xl flex justify-between items-center">
            <div className="flex items-center gap-3">
              <FaRobot className="text-xl" />
              <div>
                <h3 className="font-semibold">Weather Assistant</h3>
                <p className="text-blue-100 text-xs">Online • Ready to help</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={clearChat}
                className="text-white hover:text-blue-200 transition-colors text-sm"
                title="Clear chat"
              >
                Clear
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-blue-200 transition-colors"
                aria-label="Close chat"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 mb-4 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === 'user' ? 'bg-blue-500' : 'bg-gray-400'
                  }`}
                >
                  {message.sender === 'user' ? (
                    <FaUser className="text-white text-sm" />
                  ) : (
                    <FaRobot className="text-white text-sm" />
                  )}
                </div>
                <div
                  className={`max-w-[70%] rounded-2xl p-3 ${
                    message.sender === 'user'
                      ? 'bg-blue-500 text-white rounded-br-none'
                      : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-blue-200' : 'text-gray-500'
                    }`}
                  >
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3 mb-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center">
                  <FaRobot className="text-white text-sm" />
                </div>
                <div className="bg-white text-gray-800 rounded-2xl rounded-bl-none p-3 border border-gray-200">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about weather..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white p-2 rounded-full transition-colors"
                aria-label="Send message"
              >
                <FaPaperPlane />
              </button>
            </div>
            <p className="text-xs text-gray-500 text-center mt-2">
              Ask about temperature, forecasts, or how to use the dashboard
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;