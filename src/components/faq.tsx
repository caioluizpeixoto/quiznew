import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  
  const faqs = [
    {
      question: "O acesso é vitalício?",
      answer: "Sim, o acesso é vitalício. Você pode assistir às aulas quantas vezes quiser, no seu próprio ritmo."
    },
    {
        question: "E se meu bebê for mais velho?",
        answer: "O método Ninar+ foi desenvolvido para bebês de 0 a 24 meses. As técnicas são adaptáveis para cada fase do desenvolvimento do seu filho."
    },
    {
        question: "Em quanto tempo vejo os resultados?",
        answer: "Muitas mães relatam melhoras significativas nas primeiras noites de aplicação do método. No entanto, cada bebê é único, e o tempo pode variar."
    },
    {
        question: "O método é seguro para o meu bebê?",
        answer: "Sim, o método Ninar+ é baseado em técnicas de sono seguras e comprovadas, que fortalecem o vínculo entre mãe e bebê e respeitam o desenvolvimento infantil."
    }
  ]
  
  export function Faq() {
    return (
      <div className="w-full">
        <h2 className="font-headline text-3xl font-bold text-foreground mb-8">
          Perguntas Frequentes
        </h2>
        <Accordion type="single" collapsible className="w-full text-left">
            {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index+1}`} key={index} className="bg-card/80 border-secondary/50 px-4 rounded-lg mb-2">
                    <AccordionTrigger className="font-headline text-lg text-foreground hover:no-underline">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </div>
    )
  }
  