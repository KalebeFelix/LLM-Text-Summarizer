import os
from langchain_openai import ChatOpenAI
from langchain_core.prompts import PromptTemplate

LANGUAGE_MAP = {
    "pt": "Portuguese",
    "en": "English",
    "es": "Spanish",
}


class LLMService:
    def __init__(self):
        self.llm = ChatOpenAI(
            model="meta-llama/Meta-Llama-3-8B-Instruct",
            temperature=0.5,
            top_p=0.7,
            max_tokens=512,
            api_key=os.getenv("HF_TOKEN"),  # type: ignore
            base_url="https://router.huggingface.co/v1",
        )

        self.prompt = PromptTemplate(
            input_variables=["text", "language"],
            template=(
                "Summarize the following text concisely and translate the summary to {language}.\n"
                "Return ONLY the summary text, no explanations or meta-text.\n\n"
                "Text:\n{text}\n\n"
                "Summary in {language}:"
            ),
        )

        self.chain = self.prompt | self.llm

    def summarize_text(self, text: str, lang: str) -> str:
        language = LANGUAGE_MAP.get(lang, "English")
        result = self.chain.invoke({"text": text, "language": language})
        return result.content.strip()
