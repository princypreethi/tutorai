import { Chatbot } from '@/components/chatbot';
import { Bot } from 'lucide-react';

export default function ChatPage() {
  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="inline-block rounded-lg bg-background p-3 shadow-sm">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-secondary-foreground font-headline">
              Chat with an AI Tutor
            </h1>
            <p className="text-lg text-secondary-foreground/80 md:text-xl">
              Get instant help on any subject. Start by telling our AI tutor which subject you'd like to discuss.
            </p>
          </div>
        </div>
      </section>
      <section className="w-full pb-12 md:pb-24 lg:pb-32">
        <div className="container px-4 md:px-6">
          <Chatbot />
        </div>
      </section>
    </>
  );
}
