
"use client";

import { useState, useMemo, KeyboardEvent } from 'react';
import Image from 'next/image';
import { ArrowRight, Loader2, Check } from 'lucide-react';
import { quizQuestions } from '@/lib/quiz-questions';
import { getRecommendations, type RecommendationOutput } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { Input } from './ui/input';
import { Faq } from './faq';
import { Testimonials } from './testimonials';
import { Footer } from './footer';

type QuizState = 'in-progress' | 'loading' | 'completed';
type Answers = Record<string, string>;

export function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [inputValue, setInputValue] = useState('');
  const [quizState, setQuizState] = useState<QuizState>('in-progress');
  const [result, setResult] = useState<RecommendationOutput | null>(null);
  const { toast } = useToast();

  const progress = useMemo(() => {
    // We show progress from the second question onwards
    const displayedIndex = currentQuestionIndex;
    const totalDisplayedQuestions = quizQuestions.length;
    return ((displayedIndex) / totalDisplayedQuestions) * 100;
  }, [currentQuestionIndex]);
  
  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleNext = async (answer?: string) => {
    const finalAnswer = answer ?? inputValue;
    if (!finalAnswer && (currentQuestion.type === 'text' || currentQuestion.type === 'number')) {
        toast({
            title: "Por favor, preencha o campo.",
            variant: "destructive"
        });
        return;
    }

    const newAnswers = { ...answers, [currentQuestion.key]: finalAnswer };
    setAnswers(newAnswers);
    setInputValue('');

    const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;

    if (isLastQuestion) {
      setQuizState('loading');
      const response = await getRecommendations(newAnswers as any);
      if (response.success) {
        setResult(response.data);
        setQuizState('completed');
      } else {
        toast({
          title: "Erro",
          description: response.error,
          variant: "destructive",
        });
        setQuizState('in-progress');
      }
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleNext();
    }
  }

  const renderInputQuestion = () => (
    <div className="flex w-full max-w-sm items-center space-x-2 mx-auto">
        <Input 
            type={currentQuestion.type}
            placeholder="Digite aqui..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="bg-primary/20 border-primary/50 text-foreground"
            autoFocus
        />
        <Button 
            type="submit" 
            size="icon" 
            onClick={() => handleNext()}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
            <ArrowRight className="h-4 w-4" />
        </Button>
    </div>
  )

  return (
    <div className="w-full">
      <Card className="w-full shadow-lg border-secondary/50 backdrop-blur-sm bg-card/80">
        {quizState === 'in-progress' && (
          <>
            <CardHeader>
              <Progress value={progress} className="mb-4 h-2 bg-secondary" />
              <CardTitle className="font-headline text-2xl text-foreground">
                {currentQuestion.text}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentQuestion.type === 'radio' ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {currentQuestion.options?.map(option => (
                      <Button
                          key={option.value}
                          variant="outline"
                          size="lg"
                          className="h-auto min-h-14 whitespace-normal py-3 bg-primary/20 border-primary/50 text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors duration-300"
                          onClick={() => handleNext(option.value)}
                      >
                          {option.text}
                      </Button>
                      ))}
                  </div>
              ) : (
                  renderInputQuestion()
              )}
              
            </CardContent>
          </>
        )}

        {quizState === 'loading' && (
          <CardContent className="flex flex-col items-center justify-center space-y-4 p-16">
            <Loader2 className="h-12 w-12 animate-spin text-accent" />
            <p className="font-headline text-lg text-muted-foreground">
              Analisando suas respostas...
            </p>
          </CardContent>
        )}

        {quizState === 'completed' && result && (
          <div className="animate-fade-in p-6">
              <CardHeader className="items-center">
                  <CardTitle className="font-headline text-2xl font-bold text-accent text-center">
                    Análise Concluída!
                  </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-center">
              
              <p className="text-lg text-foreground/80 whitespace-pre-wrap">{result.recommendation}</p>

              <div className="bg-gradient-to-br from-card to-secondary/20 border border-primary/50 rounded-lg p-6 my-6 text-left w-full max-w-md mx-auto shadow-lg">
                <h3 className="font-headline text-xl font-bold text-foreground text-center mb-4">
                  🔥 Transforme as noites do seu bebê com o método Ninar+ 🔥
                </h3>
                <ul className="space-y-2 text-foreground/90">
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span>Seu bebê dormindo mais rápido</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span>Noites inteiras de sono tranquilo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span>Mais tempo para você descansar</span>
                  </li>
                   <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span>Método simples e testado por centenas de mães</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span>Acesso imediato e vitalício</span>
                  </li>
                </ul>
                <div className="text-center mt-6">
                  <p className="text-muted-foreground line-through">R$ 97,00</p>
                  <p className="text-accent font-bold text-3xl animate-pulse">Agora apenas R$ 19,90</p>
                </div>
              </div>
              
              <Button
                  size="lg"
                  className="w-full max-w-xs animate-glow bg-gradient-to-r from-yellow-400 to-yellow-500 shadow-lg transition-shadow duration-300 hover:shadow-accent"
                  onClick={() => window.open('https://pay.cakto.com.br/8om2jx5_585189', '_blank')}
              >
                  <span className="bg-gradient-to-r from-blue-900 to-gray-800 bg-clip-text text-transparent text-xl font-semibold">
                    Quero começar agora
                  </span>
              </Button>
              </CardContent>
          </div>
        )}
      </Card>
      
      {quizState === 'completed' && (
        <>
          <Testimonials />
          <div className="flex justify-center my-8">
            <Image 
              src="https://i.ibb.co/PvCC7byq/Selo-de-Garantia-de-7-Dias-PNG-Transparente-Sem-Fundo-1.png" 
              alt="Selo de Garantia de 7 dias"
              width={200}
              height={200}
              className="object-contain"
            />
          </div>
          <div className="w-full max-w-2xl text-center my-16 mx-auto">
             <p className="text-center text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                Se por algum motivo você não ficar satisfeito(a), devolvemos seu investimento em até 7 dias, sem burocracia.
            </p>
            <Faq />
          </div>
          <Footer />
        </>
      )}
    </div>
  );
}
