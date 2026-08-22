import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  User,
  Sparkles
} from 'lucide-react';
import type { AIChatMessage, RoadmapStep } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface AICoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  activeStep?: RoadmapStep | null;
}

export const AICoachDrawer: React.FC<AICoachDrawerProps> = ({
  isOpen,
  onClose
}) => {
  const { language, t } = useLanguage();
  const [inputMsg, setInputMsg] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialGreeting = language === 'hi'
    ? "नमस्ते! मैं eGuru (आपका e-सारथी AI सहायक) हूँ। सॉफ़्टवेयर इंजीनियरिंग, SOLID सिद्धांतों, सिस्टम डिज़ाइन, OOPS, डेटा स्ट्रक्चर्स या करियर मार्गदर्शन पर कोई भी प्रश्न पूछें। आज आप क्या सीखना चाहेंगे?"
    : language === 'mr'
    ? "नमस्ते! मी eGuru (तुमचा e-सारथी AI मार्गदर्शक) आहे. सॉफ्टवेअर इंजिनिअरिंग, SOLID तत्त्वे, सिस्टीम डिझाइन, OOPS, डेटा स्ट्रक्चर्स किंवा करिअर मार्गदर्शनावर कोणताही प्रश्न विचारा. आज तुम्हाला काय शिकायचे आहे?"
    : "Namaste! I am eGuru (your e-Sarthi ChatGPT-grade AI Copilot). Ask me any educational question across Software Engineering, SOLID Principles, System Design, OOPs, Data Structures, Figma UI/UX, Mathematics, or Career Guidance. What would you like to master today?";

  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: initialGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const generateEGuruAnswer = (userPrompt: string): string => {
    const lower = userPrompt.toLowerCase().trim();

    if (lower.includes('solid') || lower.includes('s.o.l.i.d')) {
      return `### 💡 S.O.L.I.D Principles in System Design & Object-Oriented Architecture

Here is the clean breakdown of the 5 SOLID Principles:

1. **Single Responsibility Principle (SRP)**: A class should have only one reason to change.
2. **Open/Closed Principle (OCP)**: Software entities should be open for extension, but closed for modification.
3. **Liskov Substitution Principle (LSP)**: Subtypes must be substitutable for their base types.
4. **Interface Segregation Principle (ISP)**: Clients should not be forced to depend on methods they do not use.
5. **Dependency Inversion Principle (DIP)**: High-level modules should not depend on low-level modules; both should depend on abstractions.

\`\`\`python
# Example SRP Clean Implementation
class UserProfile:
    def __init__(self, name: str, email: str):
        self.name = name
        self.email = email

class UserDBRepository:
    def save(self, user: UserProfile):
        print(f"Saving {user.name} to EduLearn database")
\`\`\``;
    }

    if (lower.includes('oop') || lower.includes('class') || lower.includes('object')) {
      return `### 🎯 Core Object-Oriented Programming (OOPS) Pillars

Object-Oriented Programming rests on 4 fundamental pillars:

1. **Encapsulation**: Bundling data and methods into a class while restricting direct access to object state.
2. **Abstraction**: Hiding complex execution details and providing clean interface functions.
3. **Inheritance**: Derived classes inherit properties and methods from parent classes.
4. **Polymorphism**: The ability for different objects to respond to the same function call in their unique way.

\`\`\`python
class BankAccount:
    def __init__(self, owner: str, balance: float):
        self.owner = owner
        self._balance = balance

    def deposit(self, amount: float):
        self._balance += amount
        return self._balance
\`\`\``;
    }

    return `### 🎓 eGuru AI Assistant Response

Thank you for your query: "${userPrompt}"

EduLearn's adaptive engine recommends following your structured DAG roadmap steps. Let me know if you would like code examples, step explanations, or practice interview questions in your preferred language (${language.toUpperCase()})!`;
  };

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputMsg;
    if (!text.trim()) return;

    const userMsg: AIChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMsg('');
    setIsThinking(true);

    setTimeout(() => {
      const replyText = generateEGuruAnswer(text);
      const botMsg: AIChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsThinking(false);
    }, 800);
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[480px] max-w-full bg-slate-50 dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col transition-all duration-300 animate-slideLeft text-fitDarkText dark:text-white">

          {/* Drawer Header */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-fitPurple via-purple-600 to-indigo-600 text-white flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md p-1 border border-white/30 flex items-center justify-center shrink-0">
                <img src="/eguru_avatar.png" alt="eGuru AI" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-sm sm:text-base flex items-center gap-2">
                  <span>{t('coach.title', 'eGuru AI Mentor')}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </h3>
                <p className="text-[10px] sm:text-[11px] text-purple-100 font-medium">
                  {t('coach.subtitle', '24/7 Academic & Career Guidance in your chosen language')}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Prompt Ideas Chips */}
          <div className="p-2.5 sm:p-3 bg-white dark:bg-slate-800 border-b border-slate-200/80 dark:border-slate-700 overflow-x-auto no-scrollbar flex items-center gap-2 text-xs shrink-0">
            <button
              onClick={() => handleSend(t('coach.prompt1', 'Explain Object-Oriented Programming concepts simply with real-world examples.'))}
              className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-fitPurple dark:text-purple-300 border border-purple-200 dark:border-purple-800 whitespace-nowrap font-semibold hover:bg-purple-100 transition-all text-[11px] cursor-pointer"
            >
              💡 {language === 'hi' ? 'OOPS सरलता से समझाएं' : language === 'mr' ? 'OOPS सोप्या भाषेत समजावा' : 'Explain OOPS'}
            </button>
            <button
              onClick={() => handleSend("Explain S.O.L.I.D Principles with Python examples.")}
              className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 whitespace-nowrap font-semibold hover:bg-indigo-100 transition-all text-[11px] cursor-pointer"
            >
              🚀 SOLID Principles
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex items-start gap-2.5 sm:gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 ${isUser ? 'bg-fitPurple text-white' : 'bg-emerald-100 border border-emerald-300'}`}>
                    {isUser ? <User className="w-4 h-4" /> : <img src="/eguru_avatar.png" alt="eGuru" className="w-full h-full object-contain" />}
                  </div>

                  <div className={`max-w-[85%] p-3.5 sm:p-4 rounded-2xl text-xs space-y-2 ${isUser ? 'bg-fitPurple text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-white rounded-tl-none shadow-sm'}`}>
                    <div className="whitespace-pre-wrap leading-relaxed font-medium">
                      {msg.text}
                    </div>
                    <div className="text-[10px] opacity-70 text-right font-mono">
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}

            {isThinking && (
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center">
                  <img src="/eguru_avatar.png" alt="eGuru" className="w-full h-full object-contain animate-bounce" />
                </div>
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl text-xs font-bold text-fitPurple dark:text-purple-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 animate-spin text-amber-500" />
                  <span>eGuru is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Footer Input */}
          <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder={t('coach.inputPlaceholder', 'Ask eGuru anything about your learning path...')}
                className="flex-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs text-fitDarkText dark:text-white font-medium focus:outline-none focus:border-fitPurple transition-all"
              />
              <button
                type="submit"
                disabled={!inputMsg.trim() || isThinking}
                className="p-2.5 sm:p-3 rounded-2xl bg-fitPurple hover:bg-fitPurpleDark text-white transition-all shadow-md disabled:opacity-40 cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      )}
    </>
  );
};
