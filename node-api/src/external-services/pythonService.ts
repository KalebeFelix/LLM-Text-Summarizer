import axios from 'axios';

const PYTHON_SERVICE_URL =
  process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';

interface SummarizeResponse {
  summary: string;
}

export class PythonService {
  async summarize(text: string, lang: string): Promise<string> {
    const response = await axios.post<SummarizeResponse>(
      `${PYTHON_SERVICE_URL}/summarize`,
      { text, lang },
      { timeout: 120_000 }
    );
    return response.data.summary;
  }
}
