"use client";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import courses from "../lib/constants/courses";
import Image from "next/image";
import Button from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";

const CoursePage = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    // Filter courses based on search term and selected category
    const filteredCourses = useMemo(() => {
        return courses.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.description.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesCategory = selectedCategory === "all" || 
                course.category.toLowerCase().replace(/[^a-z0-9]/g, '-') === selectedCategory ||
                course.category.toLowerCase() === selectedCategory;
            
            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory]);

    return (
        <div className="bg-gray-100">
            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-tight font-headline">Course Catalog</h1>
                    <p className="mt-2 text-gray-500 max-w-2xl">
                        Browse our extensive catalog of courses. Find the perfect one to start your learning journey today.
                    </p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <Input 
                        placeholder="Search courses..." 
                        className="flex-grow" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger>
                            <SelectValue placeholder="Filter by category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            <SelectItem value="programming">Programming</SelectItem>
                            <SelectItem value="web-development">Web Development</SelectItem>
                            <SelectItem value="data-science">Data Science</SelectItem>
                            <SelectItem value="ai-ml">AI/ML</SelectItem>
                            <SelectItem value="design">Design</SelectItem>
                            <SelectItem value="marketing">Marketing</SelectItem>
                        </SelectContent>
                    </Select>  
                </div>

                {/* Show message when no courses match the filter */}
                {filteredCourses.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No courses found matching your criteria.</p>
                        <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter options.</p>
                    </div>
                )}

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredCourses.map((course, index) => (
                        <Card key={index} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                            <CardHeader>
                                <CardTitle>{course.title}</CardTitle>
                                <CardDescription>{course.category}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Image 
                                    src={course.image}
                                    alt={course.title}
                                    width={600}
                                    height={400}
                                    className="rounded-md object-cover"
                                    data-ai-hint={course.aiHint}
                                />
                                <p className="mt-4 text-sm text-gray-500">{course.description}</p>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full">Enrol Now</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CoursePage;