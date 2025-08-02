import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock } from "lucide-react"
import enrolledcourses from "../lib/constants/enrolledcourses"
import { Progress } from "@/components/ui/progress"

const DashboardPage = () => {
    return (
        <div className="bg-gray-100">
            <div className="container mx-auto py-12 px-4 md:px-6">
                <div className="mb-12">
                    <h1 className="text-4xl font-bold tracking-tight font-headline">Welcome to your Dashboard</h1>
                    <p className="mt-2 text-muted-foreground">Here&apos;s a summary of your learning journey.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-3 mb-12">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
                            <CheckCircle className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">3</div>
                            <p className="text-xs text-gray-500">Keep up the great work!</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
                            <CheckCircle className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">5</div>
                            <p className="text-xs text-gray-500">+2 since last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Learning Time</CardTitle>
                            <Clock className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">48h 15m</div>
                            <p className="text-xs text-gray-500">Your dedication is showing</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold font-headline mb-4">Your Enrolled Courses</h2>
                        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                            {enrolledcourses.map((course, index) => (
                                <Card key={index}>
                                    <CardContent className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-semibold">{course.title}</h3>
                                        <span className="text-sm font-medium text-primary">{course.progress}%</span>
                                    </div>
                                    <Progress value={course.progress} className="h-2" />
                                    <p className="text-xs text-muted-foreground mt-2">
                                        You are doing great! {100 - course.progress}% to completion.
                                    </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardPage
