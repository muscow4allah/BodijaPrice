import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Send, Paperclip, Smile, Phone, Video, MoreVertical, CheckCircle2 } from 'lucide-react';
interface ChatSupportScreenProps {
    onNavigate: (screen: string) => void;
}
const ChatSupportScreen: React.FC<ChatSupportScreenProps> = ({ onNavigate })=>{
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        {
            id: '1',
            sender: 'support',
            text: 'Hello! Welcome to Bodija Price support. How can I help you today?',
            time: '2:30 PM',
            avatar: '👨‍💼'
        },
        {
            id: '2',
            sender: 'user',
            text: 'Hi, I have a question about my recent order.',
            time: '2:32 PM'
        },
        {
            id: '3',
            sender: 'support',
            text: 'Sure! I\'d be happy to help. Could you please provide your order number?',
            time: '2:33 PM',
            avatar: '👨‍💼'
        },
        {
            id: '4',
            sender: 'user',
            text: 'It\'s order #BO12345',
            time: '2:34 PM'
        },
        {
            id: '5',
            sender: 'support',
            text: 'Perfect! I can see your order here. It was delivered successfully 2 days ago. Is there anything specific you need help with?',
            time: '2:35 PM',
            avatar: '👨‍💼'
        }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    useEffect(()=>{
        messagesEndRef.current?.scrollIntoView({
            behavior: 'smooth'
        });
    }, [
        messages
    ]);
    const sendMessage = ()=>{
        if (message.trim()) {
            const newMessage = {
                id: Date.now().toString(),
                sender: 'user',
                text: message,
                time: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                })
            };
            setMessages((prev)=>[
                    ...prev,
                    newMessage
                ]);
            setMessage('');
            setTimeout(()=>{
                const supportResponse = {
                    id: (Date.now() + 1).toString(),
                    sender: 'support',
                    text: 'Thank you for your message. Let me check that for you.',
                    time: new Date().toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                    }),
                    avatar: '👨‍💼'
                };
                setMessages((prev)=>[
                        ...prev,
                        supportResponse
                    ]);
            }, 1500);
        }
    };
    const quickReplies = [
        'Track my order',
        'Payment issue',
        'Delivery problem',
        'Product quality',
        'Refund request'
    ];
    return (<div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-green-100" data-spec-id="chat-support-screen">
      {}
      <div className="bg-green-600 text-white p-4 shadow-lg" data-spec-id="chat-header">
        <div className="flex items-center justify-between" data-spec-id="Fog8aKOj7NNtOH8W">
          <div className="flex items-center space-x-3" data-spec-id="WAAfjbRN1w3aPt3Q">
            <Button variant="ghost" size="sm" onClick={()=>onNavigate('profile')} className="text-white hover:bg-green-700 p-2" data-spec-id="back-from-chat">
              <ArrowLeft className="h-6 w-6" data-spec-id="wt4zFdsCjXLn4k57"/>
            </Button>
            <div className="flex items-center space-x-3" data-spec-id="EbkAfs3K0O1Xwhkg">
              <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center" data-spec-id="lmLATQ2lcKWIw2YP">
                <span className="text-lg" data-spec-id="eBLJJzek0UzashRU">👨‍💼</span>
              </div>
              <div data-spec-id="d79Up31mUp2B2zZr">
                <h1 className="text-lg font-bold" data-spec-id="CNBljiizUg4e3RDr">Customer Support</h1>
                <div className="flex items-center space-x-1" data-spec-id="mbhdTl4PDA25LFOb">
                  <div className="w-2 h-2 bg-green-300 rounded-full" data-spec-id="GjHXiD7cwhDO4xY4"></div>
                  <span className="text-xs text-green-100" data-spec-id="v9qJ6UQE5jYExLif">Online</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex space-x-2" data-spec-id="EH3EBQLR34O5UcvZ">
            <Button variant="ghost" size="sm" className="text-white hover:bg-green-700 p-2" data-spec-id="voice-call-support">
              <Phone className="h-5 w-5" data-spec-id="U1YrA8wf73ZfE9td"/>
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-green-700 p-2" data-spec-id="video-call-support">
              <Video className="h-5 w-5" data-spec-id="hktP4slb9fOfb5Y4"/>
            </Button>
          </div>
        </div>
      </div>

      {}
      <div className="flex-1 p-4 overflow-y-auto" data-spec-id="chat-messages">
        <div className="space-y-4" data-spec-id="7du28RmkF9NIzgvu">
          {messages.map((msg)=>(<div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`} data-spec-id={`message-${msg.id}`}>
              <div className={`max-w-xs lg:max-w-md ${msg.sender === 'user' ? 'order-2' : 'order-1'}`} data-spec-id="b2ckiYOoAJFn7zAY">
                {msg.sender === 'support' && (<div className="flex items-center space-x-2 mb-1" data-spec-id="k9FL84LoWGIhtPIf">
                    <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center" data-spec-id="swRpL8yVflF0wtvR">
                      <span className="text-xs" data-spec-id="kIijHkLgoRSqX64M">{msg.avatar}</span>
                    </div>
                    <span className="text-xs text-gray-500" data-spec-id="xaaDOwueFrAOEMgx">Support Team</span>
                  </div>)}
                <div className={`p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-green-600 text-white rounded-br-sm' : 'bg-white border border-gray-200 rounded-bl-sm'}`} data-spec-id="7uoM4Si3c7SK7Log">
                  <p className="text-sm" data-spec-id="Ffw8vZZ2Wy6cJkbZ">{msg.text}</p>
                </div>
                <div className={`mt-1 text-xs text-gray-500 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`} data-spec-id="lQPslOtJmdPGriH7">
                  {msg.time}
                  {msg.sender === 'user' && (<CheckCircle2 className="inline h-3 w-3 ml-1 text-green-500" data-spec-id="c3XohSgXMLH9PYAl"/>)}
                </div>
              </div>
            </div>))}
          <div ref={messagesEndRef} data-spec-id="v4EltjCiqnHzuKQ4"/>
        </div>
      </div>

      {}
      <div className="px-4 pb-2" data-spec-id="quick-replies">
        <div className="flex space-x-2 overflow-x-auto" data-spec-id="f5gUYjxhi9l5Flb3">
          {quickReplies.map((reply, index)=>(<Button key={index} variant="outline" size="sm" onClick={()=>setMessage(reply)} className="whitespace-nowrap border-green-600 text-green-600 hover:bg-green-50" data-spec-id={`quick-reply-${index}`}>
              {reply}
            </Button>))}
        </div>
      </div>

      {}
      <div className="p-4 bg-white border-t border-green-200" data-spec-id="message-input-area">
        <div className="flex items-center space-x-2" data-spec-id="FN5DT5e2jmhAHLM6">
          <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700" data-spec-id="attach-file">
            <Paperclip className="h-5 w-5" data-spec-id="VazqNDbnkOUosBu4"/>
          </Button>
          <div className="flex-1 relative" data-spec-id="HbYXeQctOsVFJp4a">
            <Input value={message} onChange={(e)=>setMessage(e.target.value)} placeholder="Type your message..." className="pr-10 border-gray-300" onKeyPress={(e)=>e.key === 'Enter' && sendMessage()} data-spec-id="message-input"/>
            <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700" data-spec-id="emoji-picker">
              <Smile className="h-4 w-4" data-spec-id="s0z6qEZOEEVpNrRX"/>
            </Button>
          </div>
          <Button onClick={sendMessage} disabled={!message.trim()} className="bg-green-600 hover:bg-green-700" data-spec-id="send-message">
            <Send className="h-5 w-5" data-spec-id="ED1jo2xBWS73E2pR"/>
          </Button>
        </div>
      </div>
    </div>);
};
export default ChatSupportScreen;
