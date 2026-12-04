import type { Answers } from "../types/questionnaire";

const API_BASE_URL = "/api";

interface ApiResponse {
  success: boolean;
  message?: string;
  answers?: Answers;
}

async function readResponse(response: Response): Promise<ApiResponse> {
  const data: ApiResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || `HTTP error: ${response.status}`);
  }

  return data;
}

export async function postAnswers(
  questionnaireId: number,
  answers: Answers
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/saveAnswers.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ questionnaireId, answers }),
  });

  await readResponse(response);
}

export async function fetchAnswers(questionnaireId: number): Promise<Answers> {
  const response = await fetch(
    `${API_BASE_URL}/loadAnswers.php?id=${questionnaireId}`
  );
  const data = await readResponse(response);

  return data.answers ?? {};
}