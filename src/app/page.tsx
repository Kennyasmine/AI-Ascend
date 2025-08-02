import Button from "@/components/ui/button";
import { ArrowRight, Bot, Laptop, ListChecks } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col animate-fade-in">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 lg:py-40">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-300 to-gray-500 opacity-50"></div>
        <div className="container mx-auto px-4 md:px-6 text-center relative">
          <div className="flex flex-col items-center space-y-6">
            <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm animate-fade-in-up animation-delay-200">
              <span className="block text-[#8b6bd1]">
                Powered by Generative AI
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter font-headline block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-fade-in-up animation-delay-400">
              Ascend Your Learning Journey
            </h1>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl animate-fade-in-up animation-delay-600">
              Unlock your potential with our AI-driven platform. Personalized learning paths, intelligent tutoring, and a world of knowledge at your fingertips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/courses">
                <Button variant="solid">
                  Explore Courses
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/tutors">
                <Button variant="transparent">
                  Chat with AI Tutor
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sub Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 rounded-full bg-gray-200">
                <ListChecks className="w-8 h-8 text-[#8b6bd1]" />
              </div>
              <h3 className="text-xl font-bold font-headline">Personalized Paths</h3>
              <p className="text-muted-foreground">AI generates learning paths tailored to your goals and progress.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="p-3 rounded-full bg-gray-200">
                <Laptop className="h-8 w-8 text-[#8b6bd1]" />
              </div>
              <h3 className="text-xl font-bold font-headline">Interactive Courses</h3>
              <p className="text-muted-foreground">Engage with high-quality content across various domains.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
               <div className="p-3 rounded-full bg-gray-200">
                <Bot className="h-8 w-8 text-[#8b6bd1]" />
              </div>
              <h3 className="text-xl font-bold font-headline">24/7 AI Tutor</h3>
              <p className="text-muted-foreground">Get instant help and guidance from your personal AI tutor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-16 md:py-24 bg-gray-100 ">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight font-headline">Featured Course: AI Fundamentals</h2>
              <p className="mt-4 text-gray-500">
                Dive deep into the world of Artificial Intelligence. This course covers everything from fundamental concepts to advanced neural networks. Perfect for beginners and experts alike.
              </p>
              <div className="mt-6">
                <Link href="/courses">
                  <Button>Learn More</Button>
                </Link>
              </div>
            </div>
            {/* Image */}
            <Image
              src="/frontend.webp"
              alt="Featured Course"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
              data-ai-hint="online learning"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
