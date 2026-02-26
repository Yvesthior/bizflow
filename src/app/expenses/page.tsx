"use client"

import { useState } from "react"
import { Receipt, Wand2, Plus, ArrowRight, Loader2, Info } from "lucide-react"
import { suggestExpenseCategory } from "@/ai/flows/suggest-expense-category-flow"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Progress } from "@/components/ui/progress"

export default function ExpensesPage() {
  const [description, setDescription] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [suggestion, setSuggestion] = useState<{ category: string, confidence: number } | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!description.trim()) return

    setIsAnalyzing(true)
    setSuggestion(null)
    
    try {
      const result = await suggestExpenseCategory({ description })
      setSuggestion(result)
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Could not categorize this expense. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-8 pb-8 max-w-4xl">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-headline font-bold tracking-tight">AI Expense Manager</h1>
        <p className="text-muted-foreground">Streamline your accounting with GenAI-powered categorization.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              New Expense
            </CardTitle>
            <CardDescription>Enter details or upload a receipt to categorize.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAnalyze} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="description">Transaction Description</Label>
                <Input
                  id="description"
                  placeholder="e.g., Monthly subscription for Adobe Creative Cloud"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-background"
                />
              </div>

              <div className="p-8 border-2 border-dashed border-muted-foreground/20 rounded-lg flex flex-col items-center justify-center gap-2 bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
                <Plus className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-medium">Upload Receipt (Image)</span>
                <span className="text-xs text-muted-foreground/60">PDF, JPG, or PNG up to 5MB</span>
              </div>

              <Button type="submit" className="w-full gap-2" disabled={isAnalyzing || !description}>
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Wand2 className="h-4 w-4" />
                    Suggest Category
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {suggestion ? (
            <Card className="border-primary/20 bg-primary/5 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-primary">AI Suggestion</CardTitle>
                    <CardDescription>Based on your transaction description</CardDescription>
                  </div>
                  <Badge className="bg-primary hover:bg-primary/90">
                    {(suggestion.confidence * 100).toFixed(0)}% Match
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white rounded-full shadow-sm">
                    <Receipt className="h-6 w-6 text-primary" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Suggested Category</div>
                    <div className="text-xl font-bold">{suggestion.category}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span>Confidence Score</span>
                    <span>{suggestion.confidence > 0.8 ? 'Highly Reliable' : 'Review Advised'}</span>
                  </div>
                  <Progress value={suggestion.confidence * 100} className="h-2" />
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1" variant="default" size="sm">Accept Category</Button>
                  <Button className="flex-1" variant="outline" size="sm">Choose Different</Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-dashed bg-muted/20">
              <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Info className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2">No analysis yet</h3>
                <p className="text-sm text-muted-foreground max-w-[250px]">
                  Fill out the transaction description to see AI categorization in action.
                </p>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Categorization History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { desc: "Starbucks Coffee", cat: "Meals & Entertainment", date: "May 20" },
                  { desc: "AWS Web Services", cat: "Software Subscriptions", date: "May 18" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <div>
                      <div className="font-medium">{item.desc}</div>
                      <div className="text-xs text-muted-foreground">{item.date}</div>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">{item.cat}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}