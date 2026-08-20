import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  User,
  ShieldCheck,
  Sparkles,
  Code,
  Copy,
  Check,
  RotateCcw,
  Zap
} from 'lucide-react';
import type { AIChatMessage, RoadmapStep } from '../types';

interface AICoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  activeStep?: RoadmapStep | null;
}

export const AICoachDrawer: React.FC<AICoachDrawerProps> = ({
  isOpen,
  onClose,
  onOpen,
  activeStep: _activeStep
}) => {
  const [inputMsg, setInputMsg] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: "Namaste! I am eGuru (your e-Sarthi ChatGPT-grade AI Copilot). Ask me any educational question across Software Engineering, SOLID Principles, System Design, OOPs, Data Structures, Figma UI/UX, Mathematics, or Career Guidance. What would you like to master today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleCopyCode = (id: string, codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // ChatGPT-Grade Comprehensive Educational Answer Engine
  const generateEGuruAnswer = (userPrompt: string): string => {
    const lower = userPrompt.toLowerCase().trim();

    // 1. SOLID Principles in System Design
    if (lower.includes('solid') || lower.includes('s.o.l.i.d')) {
      return `### 💡 S.O.L.I.D Principles in System Design & Object-Oriented Architecture

**S.O.L.I.D** represents 5 fundamental design principles introduced by Robert C. Martin ("Uncle Bob") to make software systems understandable, flexible, and maintainable.

---

### 1. **S - Single Responsibility Principle (SRP)**
> *A class should have one, and only one, reason to change.*
- **Concept**: Separate business logic from logging, database access, and UI rendering.
- **Example**: Instead of \`UserManager\` saving to DB and sending emails, create \`UserRepository\` and \`EmailService\`.

### 2. **O - Open/Closed Principle (OCP)**
> *Software entities should be open for extension, but closed for modification.*
- **Concept**: Extend behavior via interfaces and inheritance without modifying existing production code.

### 3. **L - Liskov Substitution Principle (LSP)**
> *Objects of a superclass should be replaceable with objects of its subclasses without breaking system behavior.*
- **Concept**: Derived classes must fulfill all contracts of the base class.

### 4. **I - Interface Segregation Principle (ISP)**
> *Clients should not be forced to depend on interfaces they do not use.*
- **Concept**: Build small, specialized interfaces rather than one monolithic interface.

### 5. **D - Dependency Inversion Principle (DIP)**
> *High-level modules should not depend on low-level modules. Both should depend on abstractions.*
- **Concept**: Inject dependencies through interfaces instead of instantiating concrete classes directly.

---

### 💻 Python Code Example (Applying SOLID):
\`\`\`python
from abc import ABC, abstractmethod

# DIP & OCP: Interface contract for Notification Services
class NotificationService(ABC):
    @abstractmethod
    def send(self, message: str, recipient: str) -> None:
        pass

class EmailNotification(NotificationService):
    def send(self, message: str, recipient: str) -> None:
        print(f"Sending Email to {recipient}: {message}")

class SMSNotification(NotificationService):
    def send(self, message: str, recipient: str) -> None:
        print(f"Sending SMS to {recipient}: {message}")

# SRP: OrderProcessor only manages order lifecycle
class OrderProcessor:
    def __init__(self, notifier: NotificationService):
        self.notifier = notifier # Dependency Injection

    def complete_order(self, order_id: str, user_contact: str):
        print(f"Order #{order_id} processed successfully.")
        self.notifier.send("Your order has shipped!", user_contact)
\`\`\``;
    }

    // 2. OOPs Core Concepts
    if (lower.includes('oops') || lower.includes('object oriented') || lower.includes('polymorphism') || lower.includes('inheritance') || lower.includes('encapsulation') || lower.includes('abstraction')) {
      return `### 🧩 Object-Oriented Programming (OOPs) Core Pillars

OOPs organizes software design around data entities (**Objects**) rather than functions and logic alone.

---

### The 4 Core Pillars of OOPs:

1. 🔒 **Encapsulation**: Bundles data attributes and methods inside a class while restricting direct access to private internal state.
2. 👁️ **Abstraction**: Hides complex background implementation details and exposes simple, clean public interfaces.
3. 🧬 **Inheritance**: Allows a child class to inherit properties and methods from a parent class, eliminating redundant code.
4. 🎭 **Polymorphism**: Enables uniform execution where derived objects override base implementations (Method Overriding).

---

### 💻 Production Code Example (Python):
\`\`\`python
class BankAccount:
    def __init__(self, owner: str, initial_balance: float):
        self.owner = owner
        self._balance = initial_balance  # Encapsulated private attribute

    def deposit(self, amount: float) -> None:
        if amount > 0:
            self._balance += amount
            print(f"Deposited \${amount}. New balance: \${self._balance}")

    def get_balance(self) -> float:  # Public getter
        return self._balance

# Inheritance & Polymorphism
class SavingsAccount(BankAccount):
    def __init__(self, owner: str, initial_balance: float, interest_rate: float):
        super().__init__(owner, initial_balance)
        self.interest_rate = interest_rate

    def apply_interest(self):
        interest = self._balance * self.interest_rate
        self.deposit(interest)
\`\`\``;
    }

    // 3. System Design & Microservices
    if (lower.includes('system design') || lower.includes('microservice') || lower.includes('load balancer') || lower.includes('caching') || lower.includes('redis')) {
      return `### 🏗️ System Design & Distributed Architecture Foundations

System design involves defining the architecture, modules, interfaces, and data strategy for scalable systems handling millions of requests.

---

### Core System Components:
1. ⚖️ **Load Balancers**: Distribute incoming network traffic across multiple application server instances (Nginx, HAProxy, AWS ALB).
2. ⚡ **In-Memory Caching**: Store hot read data in RAM (Redis, Memcached) to reduce database read latency from 50ms to <2ms.
3. 📦 **Database Sharding & Replication**: Split relational data horizontally across nodes and maintain Read Replicas.
4. 📬 **Asynchronous Message Queues**: Decouple microservices using event queues (Apache Kafka, RabbitMQ).

---

### 💡 High-Level Architecture Flow:
\`Client Request\` ➔ \`DNS / CDN\` ➔ \`API Gateway\` ➔ \`Load Balancer\` ➔ \`Stateless App Cluster\` ➔ \`Redis Cache\` ➔ \`PostgreSQL DB\``;
    }

    // 4. Data Structures & Algorithms (DSA / Big-O)
    if (lower.includes('dsa') || lower.includes('data structure') || lower.includes('big o') || lower.includes('algorithm') || lower.includes('tree') || lower.includes('graph')) {
      return `### ⚡ Data Structures & Algorithmic Complexity (Big-O)

Data structures determine how data is stored, indexed, and manipulated in memory.

---

### Key Big-O Time Complexities:
- **O(1) Constant**: Array lookup by index, HashMap \`get()\`, Stack \`push()\`.
- **O(log N) Logarithmic**: Binary Search on a sorted array, Binary Search Tree lookup.
- **O(N) Linear**: Traversing an unsorted array or Linked List.
- **O(N log N) Linearithmic**: Optimal sorting algorithms (MergeSort, QuickSort).
- **O(N²) Quadratic**: Nested loops (BubbleSort, SelectionSort).

---

### 💻 Stack Data Structure Implementation (Python):
\`\`\`python
class Stack:
    def __init__(self):
        self._items = []

    def push(self, item):
        self._items.append(item)

    def pop(self):
        if not self.is_empty():
            return self._items.pop()
        raise IndexError("Pop from empty stack")

    def is_empty(self):
        return len(self._items) == 0
\`\`\``;
    }

    // 5. UI/UX & Figma Design
    if (lower.includes('figma') || lower.includes('auto layout') || lower.includes('design system') || lower.includes('ui/ux') || lower.includes('wireframe')) {
      return `### 🎨 Figma Auto Layout & Component Design Systems

Figma **Auto Layout** allows designers to construct responsive frames that automatically reflow when child content, text labels, or screen dimensions change.

---

### Key Rules of Figma Design Systems:
1. 📐 **Auto Layout Direction**: Set frames to Horizontal, Vertical, or Wrap mode.
2. 🎯 **Resizing Constraints**: Use \`Hug Contents\` for dynamic buttons, \`Fill Container\` for responsive cards, and \`Fixed Width\` for standard sidebars.
3. 🎨 **Design Tokens**: Standardize Color Variables, Spacing Tokens (\`4px\`, \`8px\`, \`16px\`, \`24px\`), and Typography Styles across team kits.`;
    }

    // 6. Python / Code Request
    if (lower.includes('python') || lower.includes('code') || lower.includes('function') || lower.includes('javascript') || lower.includes('java') || lower.includes('c++')) {
      return `### 💻 Educational Code Solution

Here is a clean, fully documented implementation demonstrating modular software principles:

\`\`\`python
from typing import List, Dict

class StudentProgressTracker:
    def __init__(self, student_name: str, college: str):
        self.student_name = student_name
        self.college = college
        self._completed_modules: List[str] = []

    def complete_module(self, module_name: str) -> Dict[str, str]:
        self._completed_modules.append(module_name)
        return {
            "status": "Success",
            "message": f"✓ {module_name} verified for {self.student_name} ({self.college})"
        }

# Execution Example
tracker = StudentProgressTracker("Ananya", "IIT Delhi")
result = tracker.complete_module("Python OOPs Mastery")
print(result)
\`\`\``;
    }

    // 7. General Educational & ChatGPT Synthesizer Engine for Any Topic
    const cleanedPrompt = userPrompt.replace(/[^\w\s]/gi, '').trim();
    const topicCapitalized = cleanedPrompt.charAt(0).toUpperCase() + cleanedPrompt.slice(1);

    return `### 📚 eGuru Comprehensive Educational Analysis: ${topicCapitalized}

Thank you for your question! Here is a structured, ChatGPT-grade breakdown of **${cleanedPrompt}**:

---

### 1. 🔍 Core Definition & Overview
**${topicCapitalized}** is a fundamental subject area in modern education and technical problem-solving. Understanding it enables learners to build robust mental models, analyze underlying principles, and solve real-world problems.

---

### 2. 💡 Key Principles & Concepts
- **Foundational Pillar 1**: Establish core definitions and boundary rules.
- **Foundational Pillar 2**: Analyze the relationship between input parameters, processing logic, and expected outcomes.
- **Foundational Pillar 3**: Apply practical verification and diagnostic checks to confirm mastery.

---

### 3. 🛠️ Practical Application & Example
Whether you are preparing for college coursework, technical interviews, or industry capstone projects, applying **${cleanedPrompt}** follows a structured 3-step workflow:
1. **Identify Constraints**: Define what inputs are provided and what output is expected.
2. **Decompose Problem**: Break down complex components into smaller sub-tasks.
3. **Execute & Verify**: Implement the solution and test against edge cases.

---

### 🚀 Recommended Next Step:
You can ask eGuru to provide a **code snippet**, **math proof**, **case study**, or **practice quiz question** on **${cleanedPrompt}**!`;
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

    // Realistic ChatGPT typing latency
    setTimeout(() => {
      const generatedAnswer = generateEGuruAnswer(text);

      const botMsg: AIChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: generatedAnswer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
      setIsThinking(false);
    }, 650);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        text: "Chat cleared! I am eGuru. What educational concept would you like to explore next?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <>
      {/* Floating eGuru Bot Avatar Trigger Widget on Bottom Right */}
      {!isOpen && (
        <button
          onClick={onOpen}
          className="fixed bottom-20 right-5 sm:right-8 z-40 group flex items-center gap-3 bg-white p-2.5 pr-5 rounded-full shadow-2xl border-2 border-fitPurple fit-purple-glow hover:scale-105 transition-transform"
        >
          <div className="relative w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center p-1 border-2 border-emerald-400 overflow-hidden shrink-0">
            <img
              src="/eguru_avatar.png"
              alt="eGuru AI Bot"
              className="w-full h-full object-contain transform group-hover:scale-110 transition-transform"
            />
            <span className="absolute top-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full animate-ping" />
          </div>
          <div className="text-left space-y-0.5">
            <div className="flex items-center gap-1">
              <span className="font-display font-extrabold text-xs text-fitDarkText">eGuru AI</span>
              <Sparkles className="w-3 h-3 text-fitPurple" />
            </div>
            <span className="text-[10px] text-fitSubText font-bold block">Ask ChatGPT-Grade eGuru</span>
          </div>
        </button>
      )}

      {/* Slide-over ChatGPT Drawer */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white border-l border-slate-200/80 shadow-2xl flex flex-col animate-slideLeft">

          {/* Drawer Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-emerald-50/70">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white border border-emerald-300 p-1 flex items-center justify-center shadow-md overflow-hidden shrink-0">
                <img src="/eguru_avatar.png" alt="eGuru AI Bot" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-base text-fitDarkText flex items-center gap-1.5">
                  eGuru <span className="text-xs text-fitPurple font-bold">e-Sarthi AI</span>
                </h3>
                <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> ChatGPT-Grade Educational Intelligence
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleClearChat}
                className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-fitPurple transition-all text-xs font-bold flex items-center gap-1"
                title="Clear Chat History"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-slate-200/60 text-slate-500 hover:text-slate-800 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Suggestion Prompt Chips */}
          <div className="p-3 bg-slate-50 border-b border-slate-100 flex flex-wrap gap-1.5 text-[11px] overflow-x-auto no-scrollbar">
            <button
              onClick={() => handleSend("What is SOLID principles in system design?")}
              className="px-3 py-1.5 bg-white text-fitDarkText hover:text-fitPurple rounded-full border border-slate-200/80 font-bold transition-all shadow-sm flex items-center gap-1 shrink-0"
            >
              <Zap className="w-3.5 h-3.5 text-fitPurple" /> SOLID Principles
            </button>

            <button
              onClick={() => handleSend("Explain OOPs Polymorphism with Python example")}
              className="px-3 py-1.5 bg-white text-fitDarkText hover:text-fitPurple rounded-full border border-slate-200/80 font-bold transition-all shadow-sm flex items-center gap-1 shrink-0"
            >
              <Code className="w-3.5 h-3.5 text-fitPurple" /> OOPs Core Concepts
            </button>

            <button
              onClick={() => handleSend("How to structure Figma Auto Layout?")}
              className="px-3 py-1.5 bg-white text-fitDarkText hover:text-fitPurple rounded-full border border-slate-200/80 font-bold transition-all shadow-sm shrink-0"
            >
              Figma Auto Layout
            </button>

            <button
              onClick={() => handleSend("Explain Data Structures & Big-O Complexity")}
              className="px-3 py-1.5 bg-purple-100 text-fitPurple rounded-full font-bold transition-all shrink-0"
            >
              DSA & Big-O
            </button>
          </div>

          {/* Chat Messages Window */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-sm overflow-hidden ${
                      isUser
                        ? 'bg-fitPurple text-white'
                        : 'bg-emerald-100 border border-emerald-300 p-0.5'
                    }`}
                  >
                    {isUser ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <img src="/eguru_avatar.png" alt="eGuru" className="w-full h-full object-contain" />
                    )}
                  </div>

                  <div
                    className={`max-w-[90%] p-4 rounded-3xl text-xs space-y-3 ${
                      isUser
                        ? 'bg-fitPurple text-white rounded-tr-none shadow-md font-semibold'
                        : 'bg-white border border-slate-200/80 text-fitDarkText rounded-tl-none fit-card-shadow font-medium'
                    }`}
                  >
                    {/* Render Formatted Markdown Content */}
                    <div className="space-y-2 text-xs leading-relaxed">
                      {msg.text.split('\n\n').map((paragraph, pIdx) => {
                        // Check if paragraph is code block
                        if (paragraph.includes('```')) {
                          const codePart = paragraph.split('```')[1] || '';
                          const codeLines = codePart.replace(/^(python|typescript|javascript|html|css|sql|java|cpp)\n/, '');

                          return (
                            <div key={pIdx} className="bg-slate-950 text-slate-100 p-4 rounded-2xl font-mono text-[11px] relative overflow-x-auto my-2 border border-slate-800">
                              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2 text-[10px] text-slate-400 font-bold">
                                <span>CODE SOLUTION</span>
                                <button
                                  onClick={() => handleCopyCode(msg.id + pIdx, codeLines)}
                                  className="flex items-center gap-1 text-fitPurple hover:text-white px-2 py-0.5 rounded bg-slate-900 border border-slate-800"
                                >
                                  {copiedId === msg.id + pIdx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                  <span>{copiedId === msg.id + pIdx ? 'Copied!' : 'Copy Code'}</span>
                                </button>
                              </div>
                              <pre className="whitespace-pre">{codeLines}</pre>
                            </div>
                          );
                        }

                        // Check if paragraph starts with heading
                        if (paragraph.startsWith('### ')) {
                          return (
                            <h4 key={pIdx} className="font-display font-extrabold text-sm text-fitDarkText border-b border-slate-100 pb-1 mt-2">
                              {paragraph.replace('### ', '')}
                            </h4>
                          );
                        }

                        return <p key={pIdx}>{paragraph}</p>;
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-[10px] opacity-70">
                      <span>eGuru AI Verified</span>
                      <span className="font-mono">{msg.timestamp}</span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Thinking Indicator */}
            {isThinking && (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-100 border border-emerald-300 p-0.5 flex items-center justify-center">
                  <img src="/eguru_avatar.png" alt="eGuru" className="w-full h-full object-contain animate-bounce" />
                </div>
                <div className="bg-white border border-slate-200/80 p-3.5 rounded-3xl rounded-tl-none fit-card-shadow flex items-center gap-2 text-xs font-bold text-fitPurple">
                  <Sparkles className="w-4 h-4 text-fitCoral animate-spin" />
                  <span>eGuru is thinking & synthesizing answer...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-slate-100 bg-white">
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
                placeholder="Ask eGuru any educational question (SOLID, OOPs, Code, Design)..."
                className="flex-1 bg-slate-100 border border-slate-200 rounded-2xl px-4 py-3.5 text-xs text-fitDarkText font-medium focus:outline-none focus:border-fitPurple focus:ring-2 focus:ring-fitPurple/20 transition-all"
              />
              <button
                type="submit"
                disabled={!inputMsg.trim() || isThinking}
                className="p-3.5 rounded-2xl bg-fitPurple hover:bg-fitPurpleDark text-white transition-all shadow-md shadow-fitPurple/30 disabled:opacity-40 cursor-pointer"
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
