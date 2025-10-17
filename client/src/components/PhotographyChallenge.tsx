import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera } from "lucide-react";

interface PhotographyChallengeProps {
  onGetStarted: () => void;
}

export function PhotographyChallenge({ onGetStarted }: PhotographyChallengeProps) {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="p-8 md:p-12">
            <div className="flex flex-col items-center text-center mb-8">
              <Badge variant="secondary" className="mb-4 bg-chart-3 text-chart-3-foreground">
                Limited Offer
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Book 3 Sessions, Get 4th Free Challenge
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Commit to capturing your most important moments, and we'll reward your loyalty
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-background/50 backdrop-blur-sm rounded-lg p-6 border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold">
                    1
                  </div>
                  <h3 className="text-lg font-semibold">Commitment</h3>
                </div>
                <p className="text-muted-foreground">
                  Book <strong>3 photography sessions</strong> within the next 6 months. Choose from family portraits, business headshots, or event photography.
                </p>
              </div>

              <div className="bg-background/50 backdrop-blur-sm rounded-lg p-6 border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-chart-5 text-white font-bold">
                    2
                  </div>
                  <h3 className="text-lg font-semibold">Reward</h3>
                </div>
                <p className="text-muted-foreground">
                  Successfully complete the challenge, and you'll receive your <strong>4th session completely free</strong> (up to $300 value).
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={onGetStarted}
                className="text-lg px-8"
                data-testid="button-challenge-cta"
              >
                <Camera className="w-5 h-5 mr-2" />
                Accept Challenge
              </Button>
              <p className="text-sm text-muted-foreground">
                Limited to first 20 clients
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
