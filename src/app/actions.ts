
'use server';

import { z } from 'zod';

const AnswersSchema = z.object({
  motherName: z.string().min(1, "O nome da mãe é obrigatório."),
  babyName: z.string().min(1, "O nome do bebê é obrigatório."),
  timeToSleep: z.string(),
  nightWakings: z.string(),
  tirednessImpact: z.string(),
  methodsTried: z.string(),
  bedtimeFeeling: z.string(),
  lifeChangingSleep: z.string(),
  methodInterest: z.string(),
});

type Answers = z.infer<typeof AnswersSchema>;

export type RecommendationOutput = {
    recommendation: string;
};

export async function getRecommendations(answers: Answers): Promise<{ success: true, data: RecommendationOutput } | { success: false, error: string }> {
  try {
    const parsedAnswers = AnswersSchema.parse(answers);

    const recommendationText = `Olá, ${parsedAnswers.motherName}. Sabemos o quanto você ama o(a) ${parsedAnswers.babyName}, e justamente por isso, as noites em claro se tornam um grande desafio. A exaustão, a preocupação e a sensação de que nada funciona podem ser avassaladoras. Mas respire fundo, você não está sozinha e a solução está mais perto do que imagina.\n\nSua jornada nos mostra que você é uma mãe dedicada, buscando o melhor para seu bebê. É exatamente para mulheres como você que o Ninar+ foi desenvolvido. Ele não é apenas um método, mas um caminho de acolhimento e técnica, que já devolveu a tranquilidade para centenas de famílias.\n\nImagine noites de sono restauradoras, manhãs com mais energia e dias com mais sorrisos, tanto seus quanto do(a) ${parsedAnswers.babyName}. Chegou a hora de transformar essa realidade. Clique no botão abaixo e dê o primeiro passo para noites mais serenas e dias muito mais felizes.`;

    const result: RecommendationOutput = {
      recommendation: recommendationText
    };

    // Simulate a short delay for a more natural feel
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true, data: result };
  } catch (error: any) {
    console.error("Error processing quiz answers:", error);
    let errorMessage = "Não foi possível gerar sua recomendação. Tente novamente mais tarde.";
    if (error instanceof z.ZodError) {
        errorMessage = "Por favor, preencha todos os campos corretamente."
    }
    return { success: false, error: errorMessage };
  }
}
