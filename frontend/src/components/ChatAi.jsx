import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import axiosClient from "../utils/axiosClient";
import { Send } from 'lucide-react';

function ChatAi({problem}) {
    const [messages, setMessages] = useState([
        { role: 'model', parts:[{text: "Hi, How are you"}]},
        { role: 'user', parts:[{text: "I am Good"}]}
    ]);

    const { register, handleSubmit, reset,formState: {errors} } = useForm();
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const onSubmit = async (data) => {
        
        setMessages(prev => [...prev, { role: 'user', parts:[{text: data.message}] }]);
        reset();

        try {
            
            const response = await axiosClient.post("/ai/chat", {
                messages:messages,
                title:problem.title,
                description:problem.description,
                testCases: problem.visibleTestCases,
                startCode:problem.startCode
            });

           
            setMessages(prev => [...prev, { 
                role: 'model', 
                parts:[{text: response.data.message}] 
            }]);
        } catch (error) {
            console.error("API Error:", error);
            setMessages(prev => [...prev, { 
                role: 'model', 
                parts:[{text: "Error from AI Chatbot"}]
            }]);
        }
    };

    return (
       <div className="flex flex-col h-screen max-h-[80vh] min-h-[500px]
                rounded-2xl overflow-hidden
                bg-gradient-to-br from-indigo-950 via-purple-400 to-pink-500
                shadow-2xl border border-base-500">

  {/* Messages */}
  <div className="flex-1 overflow-y-auto p-5 space-y-4
                  scrollbar-thin scrollbar-thumb-primary/40 scrollbar-track-transparent">
    {messages.map((msg, index) => (
      <div
        key={index}
        className={`chat ${msg.role === "user" ? "chat-end" : "chat-start"}`}
      >
        <div
          className={`chat-bubble max-w-[80%] text-sm leading-relaxed
                      transition-all duration-300
                      ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30"
                          : "bg-black/60 backdrop-blur-md text-base-content shadow-md border border-base-200"
                      }`}
        >
          {msg.parts[0].text}
        </div>
      </div>
    ))}
    <div ref={messagesEndRef} />
  </div>

  {/* Input */}
  <form
    onSubmit={handleSubmit(onSubmit)}
    className="sticky bottom-0 p-4
               bg-white/10 backdrop-blur-xl
               border-t border-base-300"
  >
    <div className="flex items-center gap-3">
      <input
        placeholder="Ask me anything..."
        className="input input-bordered flex-1
                   rounded-full
                   transition-all duration-300
                   focus:ring-2 focus:ring-indigo-400/60
                   hover:border-indigo-400
                   bg-amber-300/70"
        {...register("message", { required: true, minLength: 2 })}
      />

      <button
        type="submit"
        className="btn rounded-full
                   bg-gradient-to-r from-indigo-500 to-purple-500
                   border-0 text-black
                   transition-all duration-300
                   hover:scale-110
                   hover:shadow-[0_0_20px_rgba(99,102,241,0.8)]
                   disabled:opacity-50"
        disabled={errors.message}
      >
        <Send size={18} />
      </button>
    </div>
  </form>
</div>

    );
}

export default ChatAi;