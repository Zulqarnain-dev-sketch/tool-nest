import { useState } from "react";
import { toast } from "sonner";
import { Mail, MessageSquare, Send, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const FeedbackForm = () => {
  const [email, setEmail] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    // This regex is a standard and robust pattern for email validation.
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (suggestion.trim().length < 10) {
      setError("Suggestion must be at least 10 characters long.");
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log("Submitting:", { email, suggestion });
      
      toast.success("Suggestion submitted successfully!", {
        description: "Thank you for your feedback.",
      });

      // Reset form
      setEmail("");
      setSuggestion("");

    } catch (apiError) {
      console.error("Submission failed:", apiError);
      setError("Failed to submit suggestion. Please try again later.");
      toast.error("Submission failed", {
        description: "Could not submit your suggestion. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="feedback" className="section-padding bg-gradient-section">
      <div className="container-narrow">
        <Card className="shadow-elevated">
          <CardHeader className="text-center p-8 md:p-10">
            <CardTitle className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Have an Idea for a New Tool?
            </CardTitle>
            <CardDescription className="text-muted-foreground max-w-xl mx-auto">
              We are always looking to build new tools that our community finds useful.
              Share your suggestion with us!
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 md:p-10 pt-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-muted-foreground" />
                <Textarea
                  placeholder="Describe your tool idea... (min. 10 characters)"
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  className="pl-10 min-h-[120px]"
                  required
                  disabled={isLoading}
                />
              </div>
              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}
              <div className="flex justify-center">
                <Button type="submit" variant="hero" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5 mr-2" />
                  )}
                  {isLoading ? "Submitting..." : "Submit Suggestion"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FeedbackForm;
