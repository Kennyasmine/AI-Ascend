"use client";

import { Bot, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { useEffect, useRef, useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import clsx from "clsx";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Input } from "./ui/input";

type Message = {
    role: 'user' | 'assistant';
    content: string;
};

const ChatInterface = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    // const form = 

    useEffect(() => {
        if(scrollAreaRef.current) {
            const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
            if (viewport) {
                viewport.scrollTo({
                    top: viewport.scrollHeight,
                    behavior: 'smooth',
                });
            }
        }
    }, [messages, isLoading])
    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bot className="h-6 w-6 text-[#8b6bd1]" />
                        <span>Chat with your AI Tutor</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
                    <ScrollArea className="flex-1 pr-4 -mr-4" ref={scrollAreaRef}>
                        <div className="space-y-4">
                            {messages.map((message, index) => (
                                <div key={index}
                                    className={clsx(
                                        'flex items-start gap-4',
                                        message.role === 'user' ? 'justify-end' : 'justify-start'
                                    )}
                                >
                                    {message.role === 'assistant' && (
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback className="bg-primary text-primary-foreground">
                                                <Bot size={20} />
                                            </AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div
                                        className={clsx(
                                            'max-w-md rounded-lg p-3 text-sm shadow-md',
                                            message.role === 'user'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-secondary'
                                        )}
                                    >
                                        <p className="whitespace-pre-wrap">{message.content}</p>
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex items-start gap-4 justify-start">
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback className="bg-primary text-primary-foreground">
                                        <Bot size={20} />
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="bg-secondary rounded-lg p-3 text-sm flex items-center space-x-2 shadow-md">
                                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                        <span className="text-muted-foreground">Thinking...</span>
                                    </div>
                                </div>
                            )}
                            <form action="">
                                <Input 
                                    // {...form.register('question')}
                                    placeholder="Type your question here..."
                                    autoComplete="off"
                                    disabled={isLoading}
                                />
                            </form>
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>           
        </div>
    )
}

export default ChatInterface
