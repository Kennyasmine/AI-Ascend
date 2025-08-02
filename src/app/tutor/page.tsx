import ChatInterface from "@/components/chat-interface"

const TutorPage = () => {
    return (
        <div>
            <div className="container mx-auto px-4 md:px-6 py-12">
                <div className="flex flex-col items-center text-center mb-8">
                    <h1 className="text-4xl font-bold tracking-tight font-headline">AI Tutor</h1>
                    <p className="mt-2 text-muted-foreground max-w-2xl">
                    Ask me anything about your courses, or any topic you want to learn about!
                    </p>
                </div>
                <ChatInterface />
            </div>
        </div>
    )
}

export default TutorPage
