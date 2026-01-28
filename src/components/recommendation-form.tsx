"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, Sparkles, UserCheck } from "lucide-react";
import { getRecommendation } from "@/app/recommendations/actions";

const formSchema = z.object({
  studentPreferences: z.string().min(10, {
    message: "Please describe your preferences in at least 10 characters.",
  }),
  sessionFeedback: z.string().optional(),
});

type Recommendation = {
  recommendedTutor: string;
  reasoning: string;
} | null;

export function RecommendationForm() {
  const [recommendation, setRecommendation] = useState<Recommendation>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentPreferences: "",
      sessionFeedback: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    try {
      const result = await getRecommendation(values);
      setRecommendation(result);
    } catch (e) {
      setError("Failed to get recommendation. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Tell Us What You Need</CardTitle>
          <CardDescription>
            Provide some details and we'll recommend the best tutor for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="studentPreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Student Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I need help with Algebra 2, especially with functions. I prefer a tutor who uses visual examples and is patient.'"
                        {...field}
                        rows={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sessionFeedback"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Previous Session Feedback (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'My last tutor went too fast. I need someone who can break down complex problems into smaller steps.'"
                        {...field}
                        rows={3}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full" size="lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Finding Tutor...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Recommendation
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {error && (
        <p className="text-destructive mt-4 text-center">{error}</p>
      )}

      {recommendation && (
        <Card className="mt-8 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <UserCheck className="text-primary" />
              Our Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">
                {recommendation.recommendedTutor}
              </h3>
              <p className="text-muted-foreground mt-2">
                {recommendation.reasoning}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
